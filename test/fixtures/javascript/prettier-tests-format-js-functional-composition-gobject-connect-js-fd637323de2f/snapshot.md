## tokenizes: tokens

```
name[0,6] .[6,7] name[7,14] ([14,15] string[18,27|19,26]="clicked" ,[27,28] ([31,32] )[32,33] =>[34,36] name[37,48] ([48,49] )[49,50] )[51,52] ;[52,53] name[54,57] .[57,58] name[58,65] ([65,66] string[69,79|70,78]="activate" ,[79,80] name[83,88] ([89,90] )[90,91] =>[92,94] {[95,96] name[101,106] name[107,111] .[111,112] name[112,116] ([116,117] )[117,118] ;[118,119] name[124,127] .[127,128] name[128,136] ([136,137] )[137,138] ;[138,139] }[142,143] )[144,145] ;[145,146] end=147
```

## parses: tree

```
Program[0,147] sourceType="module"
  body[0]: ExpressionStatement[0,53]
    expression: CallExpression[0,52]
      callee: MemberExpression[0,14]
        object: Identifier[0,6] name="button"
        property: Identifier[7,14] name="connect"
      arguments[0]: Literal[18,27] value="clicked" raw="\"clicked\""
      arguments[1]: ArrowFunctionExpression[31,50] expression
        body: CallExpression[37,50]
          callee: Identifier[37,48] name="doSomething"
  body[1]: ExpressionStatement[54,146]
    expression: CallExpression[54,145]
      callee: MemberExpression[54,65]
        object: Identifier[54,57] name="app"
        property: Identifier[58,65] name="connect"
      arguments[0]: Literal[69,79] value="activate" raw="\"activate\""
      arguments[1]: ArrowFunctionExpression[83,143] async
        body: BlockStatement[95,143]
          body[0]: ExpressionStatement[101,119]
            expression: AwaitExpression[101,118]
              argument: CallExpression[107,118]
                callee: MemberExpression[107,116]
                  object: Identifier[107,111] name="data"
                  property: Identifier[112,116] name="load"
          body[1]: ExpressionStatement[124,139]
            expression: CallExpression[124,138]
              callee: MemberExpression[124,136]
                object: Identifier[124,127] name="win"
                property: Identifier[128,136] name="show_all"
```

## prints {"mode":"beautify"}: code

```
button.connect("clicked", () => doSomething());
app.connect(
  "activate",
  async () => {
    await data.load();
    win.show_all();
  }
);
```

## prints {"mode":"minify"}: code

```
button.connect("clicked",()=>doSomething());app.connect("activate",async()=>{await data.load();win.show_all()});
```

## prints {"mode":"copy"}: code

```
button.connect(
  "clicked",
  () => doSomething()
);
app.connect(
  "activate",
  async () => {
    await data.load();
    win.show_all();
  }
);

```
