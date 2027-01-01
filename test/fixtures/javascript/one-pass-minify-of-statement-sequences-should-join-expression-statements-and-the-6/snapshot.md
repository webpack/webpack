## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] return[17,23] !/~[23,24] name[24,25] }[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: FunctionDeclaration[0,26]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,26]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="a"
      body[1]: ReturnStatement[17,25]
        argument: UnaryExpression[23,25] prefix operator="!"
          argument: Identifier[24,25] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  a();
  return !b;
}
```

## prints {"mode":"minify"}: code

```
function f(){a();return!b}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return a(),!b}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"source":"a.js"}: code

```
function f(){return a(),!b}
```

## prints {"mode":"copy"}: code

```
function f(){a();return!b}
```
