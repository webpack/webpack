## tokenizes: tokens

```
export[0,6] function[7,15] name[16,19] ([19,20] name[20,27] )[27,28] {[29,30] const[32,37] name[38,46] =[47,48] ([49,50] )[50,51] =>[52,54] num[55,56] ;[56,57] name[59,64] name[65,69] =[70,71] name[72,80] ;[80,81] name[83,90] ([90,91] name[91,99] )[99,100] ;[100,101] }[102,103] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body: ExportNamedDeclaration[0,103]
    declaration: FunctionDeclaration[7,103]
      id: Identifier[16,19] name="run"
      params: Identifier[20,27] name="consume"
      body: BlockStatement[29,103]
        body[0]: VariableDeclaration[32,57] kind="const"
          declarations: VariableDeclarator[38,56]
            id: Identifier[38,46] name="resource"
            init: ArrowFunctionExpression[49,56] expression
              body: Literal[55,56] value=1 raw="1"
        body[1]: VariableDeclaration[59,81] kind="using"
          declarations: VariableDeclarator[65,80]
            id: Identifier[65,69] name="held"
            init: Identifier[72,80] name="resource"
        body[2]: ExpressionStatement[83,101]
          expression: CallExpression[83,100]
            callee: Identifier[83,90] name="consume"
            arguments: Identifier[91,99] name="resource"
```

## prints {"mode":"beautify"}: code

```
export function run(consume) {
  const resource = () => 1;
  using held = resource;
  consume(resource);
}
```

## prints {"mode":"minify"}: code

```
export function run(consume){const resource=()=>1;using held=resource;consume(resource)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
export function run(consume){let resource=()=>1;using held=resource;consume(resource)}
```

## prints {"mode":"copy"}: code

```
export function run(consume) {
	const resource = () => 1;
	using held = resource;
	consume(resource);
}

```
