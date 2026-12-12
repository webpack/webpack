## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] debugger[5,13] ;[13,14] name[14,15] ([15,16] )[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body[0]: IfStatement[0,14]
    test: Identifier[3,4] name="a"
    consequent: DebuggerStatement[5,14]
  body[1]: ExpressionStatement[14,18]
    expression: CallExpression[14,17]
      callee: Identifier[14,15] name="f"
```

## prints {"mode":"beautify"}: code

```
if (a) debugger;
f();
```

## prints {"mode":"minify"}: code

```
if(a)debugger;f();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
a,f();
```

## prints {"mode":"copy"}: code

```
if(a)debugger;f();
```
