## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?[6,7] name[8,9] ?.[9,11] name[11,12] ([12,13] ...[13,16] name[16,17] )[17,18] :[19,20] new[21,24] name[25,26] ([26,27] `[27,28] template[28,29] ${[29,31] name[31,32] }[32,33] template[33,34] `[34,35] ,[35,36] regexp[37,42|38,40|41,42]=/re/g ,[42,43] num[44,47]=10n )[47,48] ;[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: ExpressionStatement[0,49]
    expression: AssignmentExpression[0,48] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[4,48]
        test: Identifier[4,5] name="a"
        consequent: ChainExpression[8,18]
          expression: CallExpression[8,18]
            callee: MemberExpression[8,12] optional
              object: Identifier[8,9] name="b"
              property: Identifier[11,12] name="c"
            arguments: SpreadElement[13,17]
              argument: Identifier[16,17] name="d"
        alternate: NewExpression[21,48]
          callee: Identifier[25,26] name="E"
          arguments[0]: TemplateLiteral[27,35]
            quasis[0]: TemplateElement[28,29] value={"raw":"t","cooked":"t"}
            quasis[1]: TemplateElement[33,34] value={"raw":"u","cooked":"u"} tail
            expressions: Identifier[31,32] name="f"
          arguments[1]: Literal[37,42] raw="/re/g"
          arguments[2]: Literal[44,47] value=10n raw="10n"
```

## prints {"mode":"beautify"}: code

```
x = a ? b?.c(...d) : new E(`t${f}u`, /re/g, 10n);
```

## prints {"mode":"minify"}: code

```
x=a?b?.c(...d):new E(`t${f}u`,/re/g,10n);
```
