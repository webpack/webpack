## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[13,14] const[15,20] name[21,22] =[23,24] name[25,30] num[31,32] ;[32,33] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,35] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[13,35]
      body: VariableDeclaration[15,33] kind="const"
        declarations: VariableDeclarator[21,32]
          id: Identifier[21,22] name="x"
          init: YieldExpression[25,32]
            argument: Literal[31,32] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function* g() {
  const x = yield 1;
}
```

## prints {"mode":"minify"}: code

```
function*g(){const x=yield 1}
```

## prints {"mode":"copy"}: code

```
function* g(){ const x = yield 1; }
```
