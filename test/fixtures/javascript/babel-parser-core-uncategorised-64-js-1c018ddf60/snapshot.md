## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] {[7,8] comment[9,24|11,24|9,11]// name[25,31] ([31,32] )[32,33] ;[33,34] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: IfStatement[0,36]
    test: Identifier[4,5] name="x"
    consequent: BlockStatement[7,36]
      body: ExpressionStatement[25,34]
        expression: CallExpression[25,33]
          callee: Identifier[25,31] name="doThat"
```

## prints {"mode":"beautify"}: code

```
if (x) {
  doThat();
}
```

## prints {"mode":"minify"}: code

```
if(x){doThat()}
```

## prints {"mode":"copy"}: code

```
if (x) { // Some comment
doThat(); }
```
