## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] const[17,22] name[23,24] =[25,26] true[27,31] ?[32,33] name[34,37] =>[38,40] {[41,42] }[42,43] :[43,44] null[45,49] ;[49,50] const[54,59] name[60,63] =[64,65] string[66,71|67,70]="foo" }[72,73] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body: FunctionDeclaration[0,73]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,73]
      body[0]: VariableDeclaration[17,50] kind="const"
        declarations: VariableDeclarator[23,49]
          id: Identifier[23,24] name="g"
          init: ConditionalExpression[27,49]
            test: Literal[27,31] value=true raw="true"
            consequent: ArrowFunctionExpression[34,43]
              params: Identifier[34,37] name="foo"
              body: BlockStatement[41,43]
            alternate: Literal[45,49] raw="null"
      body[1]: VariableDeclaration[54,71] kind="const"
        declarations: VariableDeclarator[60,71]
          id: Identifier[60,63] name="foo"
          init: Literal[66,71] value="foo" raw="'foo'"
```

## prints {"mode":"beautify"}: code

```
function f() {
  const g = true ? (foo) => {} : null;

  const foo = "foo";
}
```

## prints {"mode":"minify"}: code

```
function f(){const g=true?foo=>{}:null;const foo="foo"}
```

## prints {"mode":"copy"}: code

```
function f() {
  const g = true ? foo => {}: null;

  const foo = 'foo'
}

```
