## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] [[10,11] name[11,12] ][12,13] =[14,15] name[16,17] ;[17,18] name[19,25] [[26,27] name[27,29] ][29,30] ([30,31] )[31,32] {[33,34] }[34,35] name[36,39] name[40,41] ([41,42] )[42,43] {[44,45] }[45,46] name[47,50] name[51,52] ([52,53] name[53,55] )[55,56] {[57,58] }[58,59] }[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: ClassDeclaration[0,61]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,61]
      body[0]: PropertyDefinition[10,18] computed
        key: Identifier[11,12] name="k"
        value: Identifier[16,17] name="v"
      body[1]: MethodDefinition[19,35] computed static kind="method"
        key: Identifier[27,29] name="k2"
        value: FunctionExpression[30,35]
          body: BlockStatement[33,35]
      body[2]: MethodDefinition[36,46] kind="get"
        key: Identifier[40,41] name="a"
        value: FunctionExpression[41,46]
          body: BlockStatement[44,46]
      body[3]: MethodDefinition[47,59] kind="set"
        key: Identifier[51,52] name="a"
        value: FunctionExpression[52,59]
          params: Identifier[53,55] name="v2"
          body: BlockStatement[57,59]
```

## prints {"mode":"beautify"}: code

```
class C {
  [k]=v;
  static [k2]() {}
  get a() {}
  set a(v2) {}
}
```

## prints {"mode":"minify"}: code

```
class C{[k]=v;static[k2](){}get a(){}set a(v2){}}
```

## prints {"mode":"copy"}: code

```
class C { [k] = v; static [k2]() {} get a() {} set a(v2) {} }
```
