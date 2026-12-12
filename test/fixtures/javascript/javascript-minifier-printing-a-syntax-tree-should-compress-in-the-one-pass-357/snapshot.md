## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] {[17,18] comment[18,29|20,27|18,20]/* }[29,30] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: FunctionDeclaration[0,31]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,31]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="g"
      body[1]: BlockStatement[17,30]
```

## prints {"mode":"beautify"}: code

```
function f() {
  g();
  {}
}
```

## prints {"mode":"minify"}: code

```
function f(){g();{}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g();{/*! keep */}}
```

## prints {"mode":"copy"}: code

```
function f(){g();{/*! keep */}}
```
