## tokenizes: tokens

```
function[0,8] *[9,10] name[10,11] ([11,12] )[12,13] {[14,15] name[16,21] name[22,25] .[25,26] name[26,31] ;[31,32] }[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,34] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,34]
      body: ExpressionStatement[16,32]
        expression: YieldExpression[16,31]
          argument: MemberExpression[22,31]
            object: Identifier[22,25] name="obj"
            property: Identifier[26,31] name="yield"
```

## prints {"mode":"beautify"}: code

```
function* g() {
  yield obj.yield;
}
```

## prints {"mode":"minify"}: code

```
function*g(){yield obj.yield}
```

## prints {"mode":"copy"}: code

```
function *g() { yield obj.yield; }

```
