<button {{ $attributes->class(['ui-button', 'ui-button-primary' => ! $attributes->has('variant')]) }}>
    {{ $slot }}
</button>
