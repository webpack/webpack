## tokenizes: tokens

```
name[0,1] ;[1,2] name[3,4] ;[4,5] name[6,7] ;[7,8] name[9,14] :[14,15] while[16,21] ([22,23] true[23,27] )[27,28] {[29,30] }[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: ExpressionStatement[0,2]
    expression: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[3,5]
    expression: Identifier[3,4] name="b"
  body[2]: ExpressionStatement[6,8]
    expression: Identifier[6,7] name="c"
  body[3]: LabeledStatement[9,31]
    label: Identifier[9,14] name="label"
    body: WhileStatement[16,31]
      test: Literal[23,27] value=true raw="true"
      body: BlockStatement[29,31]
```

## prints {"mode":"beautify"}: code

```
a;
b;
c;
label: while (true) {}
```

## prints {"mode":"minify"}: code

```
a;b;c;label:while(true){}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
for(a,b,c;;);
```

## prints {"mode":"copy"}: code

```
a;
b;
c;
label: while (true) {}

```
