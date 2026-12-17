## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,20] ,[20,21] name[22,28] .[28,29] name[29,46] ,[46,47] +/-[48,49] name[49,55] .[55,56] name[56,73] ,[73,74] name[75,83] ([83,84] )[84,85] ,[85,86] new[87,90] name[91,97] .[97,98] name[98,115] ,[115,116] delete[117,123] name[124,130] .[130,131] name[131,148] ,[148,149] name[150,156] .[156,157] name[157,174] ([174,175] )[175,176] ,[176,177] name[178,186] `[186,187] template[187,187] `[187,188] )[188,189] end=189
```

## parses: tree

```
Program[0,189] sourceType="module"
  body: ExpressionStatement[0,189]
    expression: CallExpression[0,189]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: Identifier[12,20] name="Infinity"
      arguments[1]: MemberExpression[22,46]
        object: Identifier[22,28] name="Number"
        property: Identifier[29,46] name="POSITIVE_INFINITY"
      arguments[2]: UnaryExpression[48,73] prefix operator="-"
        argument: MemberExpression[49,73]
          object: Identifier[49,55] name="Number"
          property: Identifier[56,73] name="NEGATIVE_INFINITY"
      arguments[3]: CallExpression[75,85]
        callee: Identifier[75,83] name="Infinity"
      arguments[4]: NewExpression[87,115]
        callee: MemberExpression[91,115]
          object: Identifier[91,97] name="Number"
          property: Identifier[98,115] name="NEGATIVE_INFINITY"
      arguments[5]: UnaryExpression[117,148] prefix operator="delete"
        argument: MemberExpression[124,148]
          object: Identifier[124,130] name="Number"
          property: Identifier[131,148] name="POSITIVE_INFINITY"
      arguments[6]: CallExpression[150,176]
        callee: MemberExpression[150,174]
          object: Identifier[150,156] name="Number"
          property: Identifier[157,174] name="POSITIVE_INFINITY"
      arguments[7]: TaggedTemplateExpression[178,188]
        tag: Identifier[178,186] name="Infinity"
        quasi: TemplateLiteral[186,188]
          quasis: TemplateElement[187,187] value={"raw":"","cooked":""} tail
```

## prints {"mode":"beautify"}: code

```
console.log(
  Infinity,
  Number.POSITIVE_INFINITY,
  -Number.NEGATIVE_INFINITY,
  Infinity(),
  new Number.NEGATIVE_INFINITY(),
  delete Number.POSITIVE_INFINITY,
  Number.POSITIVE_INFINITY(),
  Infinity``
);
```

## prints {"mode":"minify"}: code

```
console.log(Infinity,Number.POSITIVE_INFINITY,-Number.NEGATIVE_INFINITY,Infinity(),new Number.NEGATIVE_INFINITY,delete Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY(),Infinity``);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log(1/0,1/0,-(-1/0),(1/0)(),new(-1/0),delete Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY(),(1/0)``);
```

## prints {"mode":"copy"}: code

```
console.log(Infinity, Number.POSITIVE_INFINITY, -Number.NEGATIVE_INFINITY, Infinity(), new Number.NEGATIVE_INFINITY, delete Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY(), Infinity``)
```
