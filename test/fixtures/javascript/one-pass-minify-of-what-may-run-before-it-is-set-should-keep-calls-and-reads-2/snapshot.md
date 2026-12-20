## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] comment[14,38|16,36|14,16]/* var[38,41] name[42,43] =[43,44] function[44,52] ([52,53] )[53,54] {[54,55] }[55,56] ;[56,57] with[57,61] ([61,62] name[62,63] )[63,64] name[64,65] ([65,66] )[66,67] }[67,68] end=68
```

## parses: tree

```
Program[0,68] sourceType="script"
  body: FunctionDeclaration[0,68]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[13,68]
      body[0]: VariableDeclaration[38,57] kind="var"
        declarations: VariableDeclarator[42,56]
          id: Identifier[42,43] name="s"
          init: FunctionExpression[44,56]
            body: BlockStatement[54,56]
      body[1]: WithStatement[57,67]
        object: Identifier[62,63] name="o"
        body: ExpressionStatement[64,67]
          expression: CallExpression[64,67]
            callee: Identifier[64,65] name="s"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:57)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(o){var s=function(){};with(o)s()}
```
