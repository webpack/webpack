## tokenizes: tokens

```
comment[0,10|2,10|0,2]// class[11,16] name[17,18] {[19,20] string[23,36|24,35]="constructor" ([36,37] )[37,38] {[39,40] }[41,42] }[43,44] comment[46,59|48,59|46,48]// class[60,65] name[66,67] {[68,69] name[72,83] ([83,84] )[84,85] {[86,87] }[88,89] }[90,91] end=92
```

## parses: tree

```
Program[0,92] sourceType="module"
  body[0]: ClassDeclaration[11,44]
    id: Identifier[17,18] name="A"
    body: ClassBody[19,44]
      body: MethodDefinition[23,42] kind="constructor"
        key: Literal[23,36] value="constructor" raw="\"constructor\""
        value: FunctionExpression[36,42]
          body: BlockStatement[39,42]
  body[1]: ClassDeclaration[60,91]
    id: Identifier[66,67] name="B"
    body: ClassBody[68,91]
      body: MethodDefinition[72,89] kind="constructor"
        key: Identifier[72,83] name="constructor"
        value: FunctionExpression[83,89]
          body: BlockStatement[86,89]
```

## prints {"mode":"beautify"}: code

```
class A {
  constructor() {}
}
class B {
  constructor() {}
}
```

## prints {"mode":"minify"}: code

```
class A{constructor(){}}class B{constructor(){}}
```

## prints {"mode":"copy"}: code

```
// Literal
class A {
  "constructor"() { }
}

// Identifier
class B {
  constructor() { }
}

```
