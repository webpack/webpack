## tokenizes: tokens

```
var[9,12] name[13,16] =[17,18] {[19,20] name[33,34] ([34,35] )[35,36] {[37,38] }[38,39] ,[39,40] string[53,56|54,55]="b" ([56,57] )[57,58] {[59,60] }[60,61] ,[61,62] name[75,78] name[79,80] ([80,81] )[81,82] {[83,84] return[85,91] string[92,95|93,94]="c" }[95,96] ,[96,97] name[110,113] string[114,117|115,116]="d" ([117,118] )[118,119] {[120,121] return[122,128] string[129,132|130,131]="d" }[132,133] ,[133,134] name[147,150] name[151,152] ([152,153] name[153,154] )[154,155] {[156,157] name[158,169] ([169,170] name[170,171] )[171,172] ;[172,173] }[174,175] ,[175,176] name[189,192] name[193,194] ([194,195] name[195,196] )[196,197] {[198,199] name[200,211] ([211,212] name[212,213] )[213,214] ;[214,215] }[216,217] }[226,227] end=232
```

## parses: tree

```
Program[0,232] sourceType="module"
  body: VariableDeclaration[9,227] kind="var"
    declarations: VariableDeclarator[13,227]
      id: Identifier[13,16] name="obj"
      init: ObjectExpression[19,227]
        properties[0]: Property[33,39] method kind="init"
          key: Identifier[33,34] name="a"
          value: FunctionExpression[34,39]
            body: BlockStatement[37,39]
        properties[1]: Property[53,61] method kind="init"
          key: Literal[53,56] value="b" raw="\"b\""
          value: FunctionExpression[56,61]
            body: BlockStatement[59,61]
        properties[2]: Property[75,96] kind="get"
          key: Identifier[79,80] name="c"
          value: FunctionExpression[80,96]
            body: BlockStatement[83,96]
              body: ReturnStatement[85,95]
                argument: Literal[92,95] value="c" raw="\"c\""
        properties[3]: Property[110,133] kind="get"
          key: Literal[114,117] value="d" raw="\"d\""
          value: FunctionExpression[117,133]
            body: BlockStatement[120,133]
              body: ReturnStatement[122,132]
                argument: Literal[129,132] value="d" raw="\"d\""
        properties[4]: Property[147,175] kind="set"
          key: Identifier[151,152] name="e"
          value: FunctionExpression[152,175]
            params: Identifier[153,154] name="a"
            body: BlockStatement[156,175]
              body: ExpressionStatement[158,173]
                expression: CallExpression[158,172]
                  callee: Identifier[158,169] name="doSomething"
                  arguments: Identifier[170,171] name="a"
        properties[5]: Property[189,217] kind="set"
          key: Identifier[193,194] name="f"
          value: FunctionExpression[194,217]
            params: Identifier[195,196] name="a"
            body: BlockStatement[198,217]
              body: ExpressionStatement[200,215]
                expression: CallExpression[200,214]
                  callee: Identifier[200,211] name="doSomething"
                  arguments: Identifier[212,213] name="b"
```

## prints {"mode":"beautify"}: code

```
var obj = {
  a() {},
  b() {},
  get c() {
    return "c";
  },
  get d() {
    return "d";
  },
  set e(a) {
    doSomething(a);
  },
  set f(a) {
    doSomething(b);
  },
};
```

## prints {"mode":"minify"}: code

```
var obj={a(){},b(){},get c(){return"c"},get d(){return"d"},set e(a){doSomething(a)},set f(a){doSomething(b)}};
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify"}: code

```
var obj={a(){},b(){},get c(){return"c"},get d(){return"d"},set e(e){doSomething(e)},set f(e){doSomething(b)}};
```

## prints {"mode":"copy"}: code

```

        var obj = {
            a() {},
            "b"() {},
            get c() { return "c"},
            get "d"() { return "d"},
            set e(a) { doSomething(a); },
            set f(a) { doSomething(b); }
        }
    
```
