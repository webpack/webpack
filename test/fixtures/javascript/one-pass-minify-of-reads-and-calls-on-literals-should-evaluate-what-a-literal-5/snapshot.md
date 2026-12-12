## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] num[6,7] ,[7,8] name[8,9] =[9,10] {[10,11] name[11,12] :[12,13] {[13,14] name[14,15] :[15,16] num[16,17] }[17,18] }[18,19] ;[19,20] name[20,27] .[27,28] name[28,31] ([31,32] void[32,36] num[37,38] ,[38,39] +/-[39,40] name[40,41] ,[41,42] !/~[42,43] name[43,44] ,[44,45] name[45,46] ?.[46,48] name[48,49] ,[49,50] [[50,51] name[51,52] ?.[52,54] name[54,55] ][55,56] [[56,57] num[57,58] ][58,59] .[59,60] name[60,61] ,[61,62] [[62,63] +/-[63,64] name[64,65] ][65,66] [[66,67] num[67,68] ][68,69] **[69,71] num[71,72] ,[72,73] name[73,74] ,[74,75] name[75,76] )[76,77] ;[77,78] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="var"
    declarations[0]: VariableDeclarator[4,7]
      id: Identifier[4,5] name="x"
      init: Literal[6,7] value=1 raw="1"
    declarations[1]: VariableDeclarator[8,19]
      id: Identifier[8,9] name="a"
      init: ObjectExpression[10,19]
        properties: Property[11,18] kind="init"
          key: Identifier[11,12] name="b"
          value: ObjectExpression[13,18]
            properties: Property[14,17] kind="init"
              key: Identifier[14,15] name="c"
              value: Literal[16,17] value=2 raw="2"
  body[1]: ExpressionStatement[20,78]
    expression: CallExpression[20,77]
      callee: MemberExpression[20,31]
        object: Identifier[20,27] name="console"
        property: Identifier[28,31] name="log"
      arguments[0]: UnaryExpression[32,38] prefix operator="void"
        argument: Literal[37,38] value=0 raw="0"
      arguments[1]: UnaryExpression[39,41] prefix operator="-"
        argument: Identifier[40,41] name="x"
      arguments[2]: UnaryExpression[42,44] prefix operator="!"
        argument: Identifier[43,44] name="x"
      arguments[3]: ChainExpression[45,49]
        expression: MemberExpression[45,49] optional
          object: Identifier[45,46] name="a"
          property: Identifier[48,49] name="b"
      arguments[4]: MemberExpression[50,61]
        object: MemberExpression[50,59] computed
          object: ArrayExpression[50,56]
            elements: ChainExpression[51,55]
              expression: MemberExpression[51,55] optional
                object: Identifier[51,52] name="a"
                property: Identifier[54,55] name="b"
          property: Literal[57,58] value=0 raw="0"
        property: Identifier[60,61] name="c"
      arguments[5]: BinaryExpression[62,72] operator="**"
        left: MemberExpression[62,69] computed
          object: ArrayExpression[62,66]
            elements: UnaryExpression[63,65] prefix operator="-"
              argument: Identifier[64,65] name="x"
          property: Literal[67,68] value=0 raw="0"
        right: Literal[71,72] value=2 raw="2"
      arguments[6]: Identifier[73,74] name="x"
      arguments[7]: Identifier[75,76] name="x"
```

## prints {"mode":"beautify"}: code

```
var x = 1, a = { b: { c: 2 } };
console.log(void 0, -x, !x, a?.b, [a?.b][0].c, [-x][0] ** 2, x, x);
```

## prints {"mode":"minify"}: code

```
var x=1,a={b:{c:2}};console.log(void 0,-x,!x,a?.b,[a?.b][0].c,[-x][0]**2,x,x);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x=1,a={b:{c:2}};console.log(void 0,-x,!x,a?.b,[a?.b][0].c,[-x][0]**2,x,x);
```

## prints {"mode":"copy"}: code

```
var x=1,a={b:{c:2}};console.log(void 0,-x,!x,a?.b,[a?.b][0].c,[-x][0]**2,x,x);
```
