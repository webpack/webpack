## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,13] =[14,15] ([16,17] )[17,18] =>[19,21] {[22,23] name[28,37] :[37,38] for[39,42] ([43,44] ;[44,45] ;[45,46] )[46,47] break[48,53] name[54,63] ;[63,64] name[69,78] :[78,79] for[80,83] ([84,85] ;[85,86] ;[86,87] )[87,88] continue[89,97] name[98,107] ;[107,108] name[113,122] :[122,123] num[124,125] ;[125,126] }[129,130] ;[130,131] }[132,133] end=134
```

## parses: tree

```
Program[0,134] sourceType="module"
  body: ClassDeclaration[0,133]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,133]
      body: PropertyDefinition[12,131]
        key: Identifier[12,13] name="x"
        value: ArrowFunctionExpression[16,130]
          body: BlockStatement[22,130]
            body[0]: LabeledStatement[28,64]
              label: Identifier[28,37] name="arguments"
              body: ForStatement[39,64]
                body: BreakStatement[48,64]
                  label: Identifier[54,63] name="arguments"
            body[1]: LabeledStatement[69,108]
              label: Identifier[69,78] name="arguments"
              body: ForStatement[80,108]
                body: ContinueStatement[89,108]
                  label: Identifier[98,107] name="arguments"
            body[2]: LabeledStatement[113,126]
              label: Identifier[113,122] name="arguments"
              body: ExpressionStatement[124,126]
                expression: Literal[124,125] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
class C {
  x=() => {
    arguments: for (;;) break arguments;
    arguments: for (;;) continue arguments;
    arguments: 1;
  };
}
```

## prints {"mode":"minify"}: code

```
class C{x=()=>{arguments:for(;;)break arguments;arguments:for(;;)continue arguments;arguments:1}}
```

## prints {"mode":"copy"}: code

```
class C {
  x = () => {
    arguments: for (;;) break arguments;
    arguments: for (;;) continue arguments;
    arguments: 1;
  };
}

```
