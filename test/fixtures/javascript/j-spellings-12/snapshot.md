## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[10,18] :[18,19] num[20,21] ,[21,22] string[23,34|24,33]="-Infinity" :[34,35] num[36,37] }[38,39] ;[39,40] name[41,48] .[48,49] name[49,52] ([52,53] name[53,54] [[54,55] name[55,63] ][63,64] ,[64,65] name[66,67] [[67,68] +/-[68,69] name[69,77] ][77,78] ,[78,79] string[80,85|81,84]="abc" [[85,86] +/-[86,87] name[87,95] ][95,96] ,[96,97] name[98,99] ?.[99,101] [[101,102] name[102,110] ][110,111] )[111,112] ;[112,113] end=114
```

## parses: tree

```
Program[0,114] sourceType="module"
  body[0]: VariableDeclaration[0,40] kind="var"
    declarations: VariableDeclarator[4,39]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,39]
        properties[0]: Property[10,21] kind="init"
          key: Identifier[10,18] name="Infinity"
          value: Literal[20,21] value=1 raw="1"
        properties[1]: Property[23,37] kind="init"
          key: Literal[23,34] value="-Infinity" raw="\"-Infinity\""
          value: Literal[36,37] value=2 raw="2"
  body[1]: ExpressionStatement[41,113]
    expression: CallExpression[41,112]
      callee: MemberExpression[41,52]
        object: Identifier[41,48] name="console"
        property: Identifier[49,52] name="log"
      arguments[0]: MemberExpression[53,64] computed
        object: Identifier[53,54] name="o"
        property: Identifier[55,63] name="Infinity"
      arguments[1]: MemberExpression[66,78] computed
        object: Identifier[66,67] name="o"
        property: UnaryExpression[68,77] prefix operator="-"
          argument: Identifier[69,77] name="Infinity"
      arguments[2]: MemberExpression[80,96] computed
        object: Literal[80,85] value="abc" raw="\"abc\""
        property: UnaryExpression[86,95] prefix operator="-"
          argument: Identifier[87,95] name="Infinity"
      arguments[3]: ChainExpression[98,111]
        expression: MemberExpression[98,111] computed optional
          object: Identifier[98,99] name="o"
          property: Identifier[102,110] name="Infinity"
```

## prints {"mode":"beautify"}: code

```
var o = { Infinity: 1, "-Infinity": 2 };
console.log(o[Infinity], o[-Infinity], "abc"[-Infinity], o?.[Infinity]);
```

## prints {"mode":"minify"}: code

```
var o={Infinity:1,"-Infinity":2};console.log(o[Infinity],o[-Infinity],"abc"[-Infinity],o?.[Infinity]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var o={Infinity:1,"-Infinity":2};console.log(o[1/0],o[-1/0],void 0,o?.[1/0]);
```

## prints {"mode":"copy"}: code

```
var o = { Infinity: 1, "-Infinity": 2 };
console.log(o[Infinity], o[-Infinity], "abc"[-Infinity], o?.[Infinity]);

```
