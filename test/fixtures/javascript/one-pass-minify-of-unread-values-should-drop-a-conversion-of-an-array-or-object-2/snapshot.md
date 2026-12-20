## tokenizes: tokens

```
+/-[0,1] {[1,2] ...[2,5] [[5,6] ][6,7] }[7,8] ,[8,9] +/-[9,10] {[10,11] ...[11,14] string[14,17|15,16]="s" }[17,18] ,[18,19] +/-[19,20] {[20,21] ...[21,24] `[24,25] template[25,26] ${[26,28] num[28,29] }[29,30] template[30,30] `[30,31] }[31,32] ,[32,33] +/-[33,34] {[34,35] ...[35,38] {[38,39] name[39,40] :[40,41] num[41,42] }[42,43] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: ExpressionStatement[0,44]
    expression: SequenceExpression[0,44]
      expressions[0]: UnaryExpression[0,8] prefix operator="+"
        argument: ObjectExpression[1,8]
          properties: SpreadElement[2,7]
            argument: ArrayExpression[5,7]
      expressions[1]: UnaryExpression[9,18] prefix operator="+"
        argument: ObjectExpression[10,18]
          properties: SpreadElement[11,17]
            argument: Literal[14,17] value="s" raw="'s'"
      expressions[2]: UnaryExpression[19,32] prefix operator="+"
        argument: ObjectExpression[20,32]
          properties: SpreadElement[21,31]
            argument: TemplateLiteral[24,31]
              quasis[0]: TemplateElement[25,26] value={"raw":"s","cooked":"s"}
              quasis[1]: TemplateElement[30,30] value={"raw":"","cooked":""} tail
              expressions: Literal[28,29] value=1 raw="1"
      expressions[3]: UnaryExpression[33,44] prefix operator="+"
        argument: ObjectExpression[34,44]
          properties: SpreadElement[35,43]
            argument: ObjectExpression[38,43]
              properties: Property[39,42] kind="init"
                key: Identifier[39,40] name="a"
                value: Literal[41,42] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
+{ ...[] }, +{ ..."s" }, +{ ...`s${1}` }, +{ ...{ a: 1 } };
```

## prints {"mode":"minify"}: code

```
+{...[]},+{..."s"},+{...`s${1}`},+{...{a:1}};
```

## prints {"mode":"copy"}: code

```
+{...[]},+{...'s'},+{...`s${1}`},+{...{a:1}}
```
