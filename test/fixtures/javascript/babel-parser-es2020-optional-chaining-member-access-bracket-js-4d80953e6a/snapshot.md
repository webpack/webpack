## tokenizes: tokens

```
name[0,3] ?.[3,5] [[5,6] name[6,10] ][10,11] name[13,16] ?.[16,18] [[18,19] name[19,23] ][23,24] ?.[24,26] [[26,27] name[27,32] ][32,33] name[35,38] ?.[38,40] [[40,41] true[41,45] ][45,46] name[48,51] ?.[51,53] [[53,54] true[54,58] ][58,59] ?.[59,61] [[61,62] true[62,66] ][66,67] name[69,72] .[72,73] name[73,74] ?.[74,76] [[76,77] name[77,81] ][81,82] name[84,87] .[87,88] name[88,89] ?.[89,91] [[91,92] true[92,96] ][96,97] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: ChainExpression[0,11]
      expression: MemberExpression[0,11] computed optional
        object: Identifier[0,3] name="obj"
        property: Identifier[6,10] name="expr"
  body[1]: ExpressionStatement[13,33]
    expression: ChainExpression[13,33]
      expression: MemberExpression[13,33] computed optional
        object: MemberExpression[13,24] computed optional
          object: Identifier[13,16] name="obj"
          property: Identifier[19,23] name="expr"
        property: Identifier[27,32] name="other"
  body[2]: ExpressionStatement[35,46]
    expression: ChainExpression[35,46]
      expression: MemberExpression[35,46] computed optional
        object: Identifier[35,38] name="obj"
        property: Literal[41,45] value=true raw="true"
  body[3]: ExpressionStatement[48,67]
    expression: ChainExpression[48,67]
      expression: MemberExpression[48,67] computed optional
        object: MemberExpression[48,59] computed optional
          object: Identifier[48,51] name="obj"
          property: Literal[54,58] value=true raw="true"
        property: Literal[62,66] value=true raw="true"
  body[4]: ExpressionStatement[69,82]
    expression: ChainExpression[69,82]
      expression: MemberExpression[69,82] computed optional
        object: MemberExpression[69,74]
          object: Identifier[69,72] name="obj"
          property: Identifier[73,74] name="a"
        property: Identifier[77,81] name="expr"
  body[5]: ExpressionStatement[84,97]
    expression: ChainExpression[84,97]
      expression: MemberExpression[84,97] computed optional
        object: MemberExpression[84,89]
          object: Identifier[84,87] name="obj"
          property: Identifier[88,89] name="a"
        property: Literal[92,96] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
obj?.[expr];

obj?.[expr]?.[other];

obj?.[true];

obj?.[true]?.[true];

obj.a?.[expr];

obj.a?.[true];
```

## prints {"mode":"minify"}: code

```
obj?.[expr];obj?.[expr]?.[other];obj?.[true];obj?.[true]?.[true];obj.a?.[expr];obj.a?.[true];
```

## prints {"mode":"copy"}: code

```
obj?.[expr]

obj?.[expr]?.[other]

obj?.[true]

obj?.[true]?.[true]

obj.a?.[expr]

obj.a?.[true]
```
