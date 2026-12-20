## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,17] )[17,18] {[18,19] new[19,22] name[23,29] ([29,30] string[30,33|31,32]="a" )[33,34] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="m"
    params: Identifier[11,17] name="RegExp"
    body: BlockStatement[18,35]
      body: ExpressionStatement[19,34]
        expression: NewExpression[19,34]
          callee: Identifier[23,29] name="RegExp"
          arguments: Literal[30,33] value="a" raw="\"a\""
```

## prints {"mode":"beautify"}: code

```
function m(RegExp) {
  new RegExp("a");
}
```

## prints {"mode":"minify"}: code

```
function m(RegExp){new RegExp("a")}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function m(e){new e("a")}
```

## prints {"mode":"copy"}: code

```
function m(RegExp){new RegExp("a")}
```
