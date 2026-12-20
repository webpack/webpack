## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,13] =[14,15] num[16,17] name[20,27]="in" name[30,31] =[32,33] ([34,35] )[35,36] =>[37,39] name[40,41] name[44,59]="instanceof" name[62,63] =[64,65] num[66,67] name[70,77]="in" ([77,78] )[78,79] {[80,81] }[81,82] name[85,92]="in" =[93,94] num[95,96] }[97,98] end=99
```

## parses: tree

```
Program[0,99] sourceType="module"
  body: ClassDeclaration[0,98]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,98]
      body[0]: PropertyDefinition[12,17]
        key: Identifier[12,13] name="x"
        value: Literal[16,17] value=1 raw="1"
      body[1]: PropertyDefinition[20,27]
        key: Identifier[20,27] name="in"
      body[2]: PropertyDefinition[30,41]
        key: Identifier[30,31] name="y"
        value: ArrowFunctionExpression[34,41] expression
          body: Identifier[40,41] name="a"
      body[3]: PropertyDefinition[44,59]
        key: Identifier[44,59] name="instanceof"
      body[4]: PropertyDefinition[62,67]
        key: Identifier[62,63] name="z"
        value: Literal[66,67] value=1 raw="1"
      body[5]: MethodDefinition[70,82] kind="method"
        key: Identifier[70,77] name="in"
        value: FunctionExpression[77,82]
          body: BlockStatement[80,82]
      body[6]: PropertyDefinition[85,96]
        key: Identifier[85,92] name="in"
        value: Literal[95,96] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
class C {
  x=1;
  in;
  y=() => a;
  instanceof;
  z=1;
  in() {}
  in=1;
}
```

## prints {"mode":"minify"}: code

```
class C{x=1;in;y=()=>a;instanceof;z=1;in(){}in=1}
```

## prints {"mode":"copy"}: code

```
class C {
  x = 1
  \u{69}n
  y = () => a
  \u{69}nstanceof
  z = 1
  \u{69}n() {}
  \u{69}n = 1
}

```
