## tokenizes: tokens

```
function[0,8] *[9,10] name[10,11] ([11,12] )[12,13] {[14,15] name[16,19] .[19,20] name[20,25] ([25,26] )[26,27] ;[27,28] }[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: FunctionDeclaration[0,30] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,30]
      body: ExpressionStatement[16,28]
        expression: CallExpression[16,27]
          callee: MemberExpression[16,25]
            object: Identifier[16,19] name="obj"
            property: Identifier[20,25] name="yield"
```

## prints {"mode":"beautify"}: code

```
function* g() {
  obj.yield();
}
```

## prints {"mode":"minify"}: code

```
function*g(){obj.yield()}
```

## prints {"mode":"copy"}: code

```
function *g() { obj.yield(); }

```
