## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] {[5,6] function[6,14] name[15,16] ([16,17] name[17,18] )[18,19] {[19,20] }[20,21] }[21,22] name[22,23] .[23,24] name[24,30] ;[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: IfStatement[0,22]
    test: Identifier[3,4] name="c"
    consequent: BlockStatement[5,22]
      body: FunctionDeclaration[6,21]
        id: Identifier[15,16] name="f"
        params: Identifier[17,18] name="a"
        body: BlockStatement[19,21]
  body[1]: ExpressionStatement[22,31]
    expression: MemberExpression[22,30]
      object: Identifier[22,23] name="f"
      property: Identifier[24,30] name="length"
```

## prints {"mode":"beautify"}: code

```
if (c) {
  function f(a) {}
}
f.length;
```

## prints {"mode":"minify"}: code

```
if(c){function f(a){}}f.length;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
if(c){function f(a){}}f.length;
```

## prints {"mode":"copy"}: code

```
if(c){function f(a){}}f.length;

```
