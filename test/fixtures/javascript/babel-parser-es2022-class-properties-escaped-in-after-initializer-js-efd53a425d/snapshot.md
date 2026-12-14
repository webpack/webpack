## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,13] =[14,15] num[16,17] name[20,27]="in" name[30,31] =[32,33] name[34,35] name[38,53]="instanceof" name[56,57] =[58,59] num[60,61] name[64,71]="in" ([71,72] )[72,73] {[74,75] }[75,76] }[77,78] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body: ClassDeclaration[0,78]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,78]
      body[0]: PropertyDefinition[12,17]
        key: Identifier[12,13] name="x"
        value: Literal[16,17] value=1 raw="1"
      body[1]: PropertyDefinition[20,27]
        key: Identifier[20,27] name="in"
      body[2]: PropertyDefinition[30,35]
        key: Identifier[30,31] name="y"
        value: Identifier[34,35] name="a"
      body[3]: PropertyDefinition[38,53]
        key: Identifier[38,53] name="instanceof"
      body[4]: PropertyDefinition[56,61]
        key: Identifier[56,57] name="z"
        value: Literal[60,61] value=1 raw="1"
      body[5]: MethodDefinition[64,76] kind="method"
        key: Identifier[64,71] name="in"
        value: FunctionExpression[71,76]
          body: BlockStatement[74,76]
```

## prints {"mode":"beautify"}: code

```
class C {
  x=1;
  in;
  y=a;
  instanceof;
  z=1;
  in() {}
}
```

## prints {"mode":"minify"}: code

```
class C{x=1;in;y=a;instanceof;z=1;in(){}}
```

## prints {"mode":"copy"}: code

```
class C {
  x = 1
  \u{69}n
  y = a
  \u{69}nstanceof
  z = 1
  \u{69}n() {}
}

```
