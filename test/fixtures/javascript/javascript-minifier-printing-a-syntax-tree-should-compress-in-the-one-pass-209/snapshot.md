## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] new[13,16] name[17,23] ([23,24] string[24,27|25,26]="[" )[27,28] ;[28,29] name[29,35] ([35,36] string[36,39|37,38]="a" ,[39,40] string[40,43|41,42]="q" )[43,44] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: FunctionDeclaration[0,45]
    id: Identifier[9,10] name="m"
    body: BlockStatement[12,45]
      body[0]: ExpressionStatement[13,29]
        expression: NewExpression[13,28]
          callee: Identifier[17,23] name="RegExp"
          arguments: Literal[24,27] value="[" raw="\"[\""
      body[1]: ExpressionStatement[29,44]
        expression: CallExpression[29,44]
          callee: Identifier[29,35] name="RegExp"
          arguments[0]: Literal[36,39] value="a" raw="\"a\""
          arguments[1]: Literal[40,43] value="q" raw="\"q\""
```

## prints {"mode":"beautify"}: code

```
function m() {
  new RegExp("[");
  RegExp("a", "q");
}
```

## prints {"mode":"minify"}: code

```
function m(){new RegExp("[");RegExp("a","q")}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function m(){RegExp("["),RegExp("a","q")}
```

## prints {"mode":"copy"}: code

```
function m(){new RegExp("[");RegExp("a","q")}
```
