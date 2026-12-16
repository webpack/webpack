## tokenizes: tokens

```
name[0,1] =[1,2] name[2,9] .[9,10] name[10,13] ([13,14] )[14,15] **[15,17] num[17,18] ;[18,19] name[19,20] =[20,21] name[21,28] .[28,29] name[29,32] ([32,33] )[33,34] .[34,35] name[35,36] ;[36,37] name[37,38] =[38,39] name[39,46] .[46,47] name[47,50] ([50,51] )[51,52] ([52,53] )[53,54] ;[54,55] name[55,56] =[56,57] new[57,60] ([60,61] name[61,68] .[68,69] name[69,72] ([72,73] )[73,74] )[74,75] ;[75,76] end=76
```

## parses: tree

```
Program[0,76] sourceType="module"
  body[0]: ExpressionStatement[0,19]
    expression: AssignmentExpression[0,18] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[2,18] operator="**"
        left: CallExpression[2,15]
          callee: MemberExpression[2,13]
            object: Identifier[2,9] name="console"
            property: Identifier[10,13] name="log"
        right: Literal[17,18] value=2 raw="2"
  body[1]: ExpressionStatement[19,37]
    expression: AssignmentExpression[19,36] operator="="
      left: Identifier[19,20] name="y"
      right: MemberExpression[21,36]
        object: CallExpression[21,34]
          callee: MemberExpression[21,32]
            object: Identifier[21,28] name="console"
            property: Identifier[29,32] name="log"
        property: Identifier[35,36] name="a"
  body[2]: ExpressionStatement[37,55]
    expression: AssignmentExpression[37,54] operator="="
      left: Identifier[37,38] name="z"
      right: CallExpression[39,54]
        callee: CallExpression[39,52]
          callee: MemberExpression[39,50]
            object: Identifier[39,46] name="console"
            property: Identifier[47,50] name="log"
  body[3]: ExpressionStatement[55,76]
    expression: AssignmentExpression[55,75] operator="="
      left: Identifier[55,56] name="w"
      right: NewExpression[57,75]
        callee: CallExpression[61,74]
          callee: MemberExpression[61,72]
            object: Identifier[61,68] name="console"
            property: Identifier[69,72] name="log"
```

## prints {"mode":"beautify"}: code

```
x = console.log() ** 2;
y = console.log().a;
z = console.log()();
w = new (console.log())();
```

## prints {"mode":"minify"}: code

```
x=console.log()**2;y=console.log().a;z=console.log()();w=new(console.log());
```

## prints {"mode":"minify","compress":{"drop_console":true},"mangle":false}: code

```
x=(void 0)**2,y=(void 0).a,z=(void 0)(),w=new(void 0);
```

## prints {"mode":"copy"}: code

```
x=console.log()**2;y=console.log().a;z=console.log()();w=new(console.log());
```
