## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] function[13,21] name[22,25] ([25,26] name[26,27] )[27,28] {[28,29] name[29,36] .[36,37] name[37,40] ([40,41] name[41,42] )[42,43] }[43,44] function[44,52] name[53,56] ([56,57] name[57,58] )[58,59] {[59,60] return[60,66] name[67,70] ([70,71] name[71,72] )[72,73] }[73,74] function[74,82] name[83,86] ([86,87] name[87,88] )[88,89] {[89,90] name[90,93] ([93,94] name[94,95] )[95,96] }[96,97] name[97,100] ([100,101] num[101,103] )[103,104] ;[104,105] name[105,108] ([108,109] num[109,110] )[110,111] }[111,112] end=112
```

## parses: tree

```
Program[0,112] sourceType="module"
  body: FunctionDeclaration[0,112]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,112]
      body[0]: FunctionDeclaration[13,44]
        id: Identifier[22,25] name="bar"
        params: Identifier[26,27] name="k"
        body: BlockStatement[28,44]
          body: ExpressionStatement[29,43]
            expression: CallExpression[29,43]
              callee: MemberExpression[29,40]
                object: Identifier[29,36] name="console"
                property: Identifier[37,40] name="log"
              arguments: Identifier[41,42] name="k"
      body[1]: FunctionDeclaration[44,74]
        id: Identifier[53,56] name="foo"
        params: Identifier[57,58] name="x"
        body: BlockStatement[59,74]
          body: ReturnStatement[60,73]
            argument: CallExpression[67,73]
              callee: Identifier[67,70] name="bar"
              arguments: Identifier[71,72] name="x"
      body[2]: FunctionDeclaration[74,97]
        id: Identifier[83,86] name="baz"
        params: Identifier[87,88] name="a"
        body: BlockStatement[89,97]
          body: ExpressionStatement[90,96]
            expression: CallExpression[90,96]
              callee: Identifier[90,93] name="foo"
              arguments: Identifier[94,95] name="a"
      body[3]: ExpressionStatement[97,105]
        expression: CallExpression[97,104]
          callee: Identifier[97,100] name="baz"
          arguments: Literal[101,103] value=42 raw="42"
      body[4]: ExpressionStatement[105,111]
        expression: CallExpression[105,111]
          callee: Identifier[105,108] name="baz"
          arguments: Literal[109,110] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  function bar(k) {
    console.log(k);
  }
  function foo(x) {
    return bar(x);
  }
  function baz(a) {
    foo(a);
  }
  baz(42);
  baz(1);
}
```

## prints {"mode":"minify"}: code

```
function f(){function bar(k){console.log(k)}function foo(x){return bar(x)}function baz(a){foo(a)}baz(42);baz(1)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){function o(o){console.log(o)}o(42),o(1)}
```

## prints {"mode":"copy"}: code

```
function f(){function bar(k){console.log(k)}function foo(x){return bar(x)}function baz(a){foo(a)}baz(42);baz(1)}
```
