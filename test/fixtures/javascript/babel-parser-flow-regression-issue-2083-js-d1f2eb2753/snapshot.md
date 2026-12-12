## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,17] ([17,18] )[18,19] {[20,21] switch[26,32] ([33,34] num[34,35] )[35,36] {[37,38] case[45,49] ([50,51] name[51,61] .[61,62] name[62,71] |[72,73] name[74,84] .[84,85] name[85,98] )[98,99] :[99,100] }[105,106] }[109,110] name[114,117] ([117,118] )[118,119] {[120,121] switch[126,132] ([133,134] ([134,135] name[135,140] <</>>/>>>[141,143] num[144,145] )[145,146] |[147,148] name[149,154] )[154,155] {[156,157] }[157,158] }[161,162] }[163,164] end=165
```

## parses: tree

```
Program[0,165] sourceType="module"
  body: ClassDeclaration[0,164]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,164]
      body[0]: MethodDefinition[14,110] kind="method"
        key: Identifier[14,17] name="foo"
        value: FunctionExpression[17,110]
          body: BlockStatement[20,110]
            body: SwitchStatement[26,106]
              discriminant: Literal[34,35] value=1 raw="1"
              cases: SwitchCase[45,100]
                test: BinaryExpression[51,98] operator="|"
                  left: MemberExpression[51,71]
                    object: Identifier[51,61] name="MatrixType"
                    property: Identifier[62,71] name="IsScaling"
                  right: MemberExpression[74,98]
                    object: Identifier[74,84] name="MatrixType"
                    property: Identifier[85,98] name="IsTranslation"
      body[1]: MethodDefinition[114,162] kind="method"
        key: Identifier[114,117] name="bar"
        value: FunctionExpression[117,162]
          body: BlockStatement[120,162]
            body: SwitchStatement[126,158]
              discriminant: BinaryExpression[134,154] operator="|"
                left: BinaryExpression[135,145] operator="<<"
                  left: Identifier[135,140] name="typeA"
                  right: Literal[144,145] value=4 raw="4"
                right: Identifier[149,154] name="typeB"
```

## prints {"mode":"beautify"}: code

```
class Foo {
  foo() {
    switch (1) {
      case MatrixType.IsScaling | MatrixType.IsTranslation:
    }
  }
  bar() {
    switch (typeA << 4 | typeB) {}
  }
}
```

## prints {"mode":"minify"}: code

```
class Foo{foo(){switch(1){case MatrixType.IsScaling|MatrixType.IsTranslation:}}bar(){switch(typeA<<4|typeB){}}}
```

## prints {"mode":"copy"}: code

```
class Foo {
  foo() {
    switch (1) {
      case (MatrixType.IsScaling | MatrixType.IsTranslation):
    }
  }

  bar() {
    switch ((typeA << 4) | typeB) {}
  }
}

```
