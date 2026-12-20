## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] name[23,24] ?[24,25] typeof[25,31] name[32,33] :[33,34] typeof[34,40] name[41,42] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="n"
    params[1]: Identifier[13,14] name="o"
    body: BlockStatement[15,43]
      body: ReturnStatement[16,42]
        argument: ConditionalExpression[23,42]
          test: Identifier[23,24] name="n"
          consequent: UnaryExpression[25,33] prefix operator="typeof"
            argument: Identifier[32,33] name="o"
          alternate: UnaryExpression[34,42] prefix operator="typeof"
            argument: Identifier[41,42] name="o"
```

## prints {"mode":"beautify"}: code

```
function f(n, o) {
  return n ? typeof o : typeof o;
}
```

## prints {"mode":"minify"}: code

```
function f(n,o){return n?typeof o:typeof o}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(o,n){return typeof n}
```

## prints {"mode":"copy"}: code

```
function f(n,o){return n?typeof o:typeof o}
```
