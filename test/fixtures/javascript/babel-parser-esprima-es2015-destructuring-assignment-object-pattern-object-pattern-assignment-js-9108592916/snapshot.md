## tokenizes: tokens

```
([0,1] {[1,2] name[7,8] ,[8,9] name[14,15] :[15,16] name[16,17] ,[17,18] name[23,24] :[24,25] name[25,26] =[26,27] name[27,28] ,[28,29] [[34,35] name[35,36] ][36,37] :[37,38] {[38,39] name[39,40] }[40,41] ,[41,42] name[47,48] :[48,49] name[49,58] ([58,59] )[59,60] [[60,61] name[61,62] ][62,63] ,[63,64] name[69,70] :[70,71] this[71,75] .[75,76] name[76,77] }[78,79] =[80,81] num[82,83] )[83,84] ;[84,85] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body: ExpressionStatement[0,85]
    expression: AssignmentExpression[1,83] operator="="
      left: ObjectPattern[1,79]
        properties[0]: Property[7,8] shorthand kind="init"
          key: Identifier[7,8] name="a"
          value: Identifier[7,8] name="a"
        properties[1]: Property[14,17] kind="init"
          key: Identifier[14,15] name="a"
          value: Identifier[16,17] name="a"
        properties[2]: Property[23,28] kind="init"
          key: Identifier[23,24] name="a"
          value: AssignmentPattern[25,28]
            left: Identifier[25,26] name="a"
            right: Identifier[27,28] name="a"
        properties[3]: Property[34,41] computed kind="init"
          key: Identifier[35,36] name="a"
          value: ObjectPattern[38,41]
            properties: Property[39,40] shorthand kind="init"
              key: Identifier[39,40] name="a"
              value: Identifier[39,40] name="a"
        properties[4]: Property[47,63] kind="init"
          key: Identifier[47,48] name="a"
          value: MemberExpression[49,63] computed
            object: CallExpression[49,60]
              callee: Identifier[49,58] name="some_call"
            property: Identifier[61,62] name="a"
        properties[5]: Property[69,77] kind="init"
          key: Identifier[69,70] name="a"
          value: MemberExpression[71,77]
            object: ThisExpression[71,75]
            property: Identifier[76,77] name="a"
      right: Literal[82,83] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
({ a, a, a = a, [a]: { a }, a: some_call()[a], a: this.a } = 0);
```

## prints {"mode":"minify"}: code

```
({a,a,a=a,[a]:{a},a:some_call()[a],a:this.a}=0);
```

## prints {"mode":"copy"}: code

```
({
    a,
    a:a,
    a:a=a,
    [a]:{a},
    a:some_call()[a],
    a:this.a
} = 0);

```
