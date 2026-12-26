/**
 * Çiçek front-end behaviour: drawer menu, search, size buttons, WhatsApp order text.
 */
( function () {
	'use strict';

	var body = document.body;

	/* Drawer menu ------------------------------------------------------- */
	var drawer = document.getElementById( 'ks-drawer' );
	var toggle = document.querySelector( '.ks-menu-toggle' );

	function openDrawer() {
		if ( ! drawer ) { return; }
		drawer.hidden = false;
		body.classList.add( 'ks-drawer-open' );
		toggle.setAttribute( 'aria-expanded', 'true' );
		var close = drawer.querySelector( '.ks-drawer__close' );
		if ( close ) { close.focus(); }
	}
	function closeDrawer() {
		if ( ! drawer ) { return; }
		drawer.hidden = true;
		body.classList.remove( 'ks-drawer-open' );
		toggle.setAttribute( 'aria-expanded', 'false' );
		toggle.focus();
	}
	if ( toggle && drawer ) {
		toggle.addEventListener( 'click', openDrawer );
		drawer.querySelector( '.ks-drawer__close' ).addEventListener( 'click', closeDrawer );
		drawer.querySelector( '.ks-drawer__backdrop' ).addEventListener( 'click', closeDrawer );
		document.addEventListener( 'keydown', function ( e ) {
			if ( 'Escape' === e.key && ! drawer.hidden ) { closeDrawer(); }
		} );
	}

	/* Search ------------------------------------------------------------ */
	var searchBtn = document.querySelector( '.ks-search-toggle' );
	var search = document.getElementById( 'ks-search' );
	if ( searchBtn && search ) {
		searchBtn.addEventListener( 'click', function () {
			var open = search.hidden;
			search.hidden = ! open;
			searchBtn.setAttribute( 'aria-expanded', open ? 'true' : 'false' );
			if ( open ) {
				var input = search.querySelector( 'input[type="search"]' );
				if ( input ) { input.focus(); }
			}
		} );
	}

	/* Size guide link opens the tab ------------------------------------- */
	document.addEventListener( 'click', function ( e ) {
		var link = e.target.closest( '[data-ks-size-guide]' );
		if ( ! link ) { return; }
		var tab = document.querySelector( '#tab-title-ks_size_guide a' );
		var panel = document.getElementById( 'tab-ks_size_guide' );
		if ( tab && panel ) {
			e.preventDefault();
			tab.click();
			panel.scrollIntoView( { behavior: 'smooth', block: 'start' } );
		}
	} );

	/* Size buttons instead of a dropdown -------------------------------- */
	var form = document.querySelector( 'form.variations_form' );
	if ( form ) {
		var variations = [];
		try {
			variations = JSON.parse( form.getAttribute( 'data-product_variations' ) || '[]' ) || [];
		} catch ( err ) {
			variations = [];
		}

		form.querySelectorAll( 'select' ).forEach( function ( select ) {
			var name = select.getAttribute( 'name' ) || '';
			if ( name.indexOf( 'size' ) === -1 ) { return; }

			var wrap = document.createElement( 'div' );
			wrap.className = 'ks-size-swatches';
			wrap.setAttribute( 'role', 'group' );
			wrap.setAttribute( 'aria-label', 'Size' );

			Array.prototype.forEach.call( select.options, function ( opt ) {
				if ( ! opt.value ) { return; }
				var btn = document.createElement( 'button' );
				btn.type = 'button';
				btn.textContent = opt.textContent;
				btn.dataset.value = opt.value;
				btn.setAttribute( 'aria-pressed', select.value === opt.value ? 'true' : 'false' );

				var match = variations.filter( function ( v ) {
					return v.attributes && v.attributes[ name ] === opt.value;
				} );
				if ( match.length && ! match.some( function ( v ) { return v.is_in_stock; } ) ) {
					btn.disabled = true;
					btn.title = 'Sold out';
				}

				btn.addEventListener( 'click', function () {
					select.value = opt.value;
					if ( window.jQuery ) {
						window.jQuery( select ).trigger( 'change' );
					} else {
						select.dispatchEvent( new Event( 'change', { bubbles: true } ) );
					}
					wrap.querySelectorAll( 'button' ).forEach( function ( b ) {
						b.setAttribute( 'aria-pressed', b === btn ? 'true' : 'false' );
					} );
				} );
				wrap.appendChild( btn );
			} );

			select.parentNode.insertBefore( wrap, select );
			select.parentNode.classList.add( 'ks-has-swatches' );

			// Keep buttons in sync when "Clear" is used.
			select.addEventListener( 'change', function () {
				wrap.querySelectorAll( 'button' ).forEach( function ( b ) {
					b.setAttribute( 'aria-pressed', b.dataset.value === select.value ? 'true' : 'false' );
				} );
			} );
		} );
	}

	/* WhatsApp order message includes the chosen size ------------------- */
	var wa = document.querySelector( '[data-ks-wa]' );
	if ( wa && window.jQuery && form ) {
		var base = wa.getAttribute( 'href' ).split( '?' )[ 0 ];
		window.jQuery( form ).on( 'found_variation', function ( e, variation ) {
			var size = variation && variation.attributes ? ( variation.attributes.attribute_size || '' ) : '';
			var price = variation && variation.display_price ? 'Rs ' + Number( variation.display_price ).toLocaleString( 'en-PK' ) : '';
			var text = 'Assalam o Alaikum! I would like to order: ' + wa.dataset.product +
				( size ? ', size ' + size : '' ) + ( price ? ' (' + price + ')' : '' ) + '. ' + wa.dataset.link;
			wa.setAttribute( 'href', base + '?text=' + encodeURIComponent( text ) );
		} );
	}

	/* Hero: collection tabs switch the photo and advance on their own --- */
	var stage = document.querySelector( '.ks-stage' );
	if ( stage ) {
		var slides = stage.querySelectorAll( '.ks-stage__slide' );
		var tabs = stage.querySelectorAll( '.ks-stage__tab' );
		var reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
		var at = 0, timer = null, wait = 5500;
		var show = function ( n ) {
			slides[ at ].classList.remove( 'is-on' );
			tabs[ at ].classList.remove( 'is-on' );
			at = n;
			slides[ at ].classList.add( 'is-on' );
			tabs[ at ].classList.add( 'is-on' );
		};
		var start = function () {
			window.clearInterval( timer );
			stage.classList.remove( 'is-auto' );
			void stage.offsetWidth; // restart the progress bar
			stage.classList.add( 'is-auto' );
			timer = window.setInterval( function () {
				if ( ! stage.classList.contains( 'is-paused' ) && ! document.hidden ) {
					show( ( at + 1 ) % slides.length );
					start();
				}
			}, wait );
		};
		tabs.forEach( function ( tab, n ) {
			// Pointer: hovering a tab previews its photo; the click still opens the collection.
			tab.addEventListener( 'mouseenter', function () { show( n ); stage.classList.add( 'is-paused' ); } );
			tab.addEventListener( 'focus', function () { show( n ); stage.classList.add( 'is-paused' ); } );
			tab.addEventListener( 'blur', function () { stage.classList.remove( 'is-paused' ); } );
		} );
		stage.querySelector( '.ks-stage__tabs' ).addEventListener( 'mouseleave', function () {
			stage.classList.remove( 'is-paused' );
			if ( ! reduce ) { start(); }
		} );
		if ( slides.length > 1 && ! reduce ) {
			stage.style.setProperty( '--ks-stage-time', ( wait / 1000 ) + 's' );
			start();
		}
	}

}() );
