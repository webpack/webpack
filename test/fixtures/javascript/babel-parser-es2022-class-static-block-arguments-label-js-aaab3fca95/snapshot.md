## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] {[19,20] name[25,34] :[34,35] for[36,39] ([40,41] ;[41,42] ;[42,43] )[43,44] break[45,50] name[51,60] ;[60,61] name[66,75] :[75,76] for[77,80] ([81,82] ;[82,83] ;[83,84] )[84,85] continue[86,94] name[95,104] ;[104,105] name[110,119] :[119,120] num[121,122] ;[122,123] }[126,127] }[128,129] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body: ClassDeclaration[0,129]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,129]
      body: StaticBlock[12,127]
        body[0]: LabeledStatement[25,61]
          label: Identifier[25,34] name="arguments"
          body: ForStatement[36,61]
            body: BreakStatement[45,61]
              label: Identifier[51,60] name="arguments"
        body[1]: LabeledStatement[66,105]
          label: Identifier[66,75] name="arguments"
          body: ForStatement[77,105]
            body: ContinueStatement[86,105]
              label: Identifier[95,104] name="arguments"
        body[2]: LabeledStatement[110,123]
          label: Identifier[110,119] name="arguments"
          body: ExpressionStatement[121,123]
            expression: Literal[121,122] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
class C {
  static {
    arguments: for (;;) break arguments;
    arguments: for (;;) continue arguments;
    arguments: 1;
  }
}
```

## prints {"mode":"minify"}: code

```
class C{static{arguments:for(;;)break arguments;arguments:for(;;)continue arguments;arguments:1}}
```

## prints {"mode":"copy"}: code

```
class C {
  static {
    arguments: for (;;) break arguments;
    arguments: for (;;) continue arguments;
    arguments: 1;
  }
}

```
