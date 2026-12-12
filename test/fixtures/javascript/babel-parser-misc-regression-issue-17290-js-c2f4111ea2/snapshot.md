## tokenizes: tokens

```
class[0,5] name[6,16] {[17,18] name[21,24] name[25,35] ([35,36] )[36,37] {[38,39] return[44,50] this[51,55] .[55,56] privateId[56,72|57,72]="parseAttributes" ([72,73] )[73,74] }[77,78] privateId[82,98|83,98]="parseAttributes" ([98,99] )[99,100] {[101,102] num[107,110] ;[110,111] }[114,115] }[116,117] end=118
```

## parses: tree

```
Program[0,118] sourceType="module"
  body: ClassDeclaration[0,117]
    id: Identifier[6,16] name="Reflection"
    body: ClassBody[17,117]
      body[0]: MethodDefinition[21,78] kind="get"
        key: Identifier[25,35] name="attributes"
        value: FunctionExpression[35,78]
          body: BlockStatement[38,78]
            body: ReturnStatement[44,74]
              argument: CallExpression[51,74]
                callee: MemberExpression[51,72]
                  object: ThisExpression[51,55]
                  property: PrivateIdentifier[56,72] name="parseAttributes"
      body[1]: MethodDefinition[82,115] kind="method"
        key: PrivateIdentifier[82,98] name="parseAttributes"
        value: FunctionExpression[98,115]
          body: BlockStatement[101,115]
            body: ExpressionStatement[107,111]
              expression: Literal[107,110] value=111 raw="111"
```

## prints {"mode":"beautify"}: code

```
class Reflection {
  get attributes() {
    return this.#parseAttributes();
  }
  #parseAttributes() {
    111;
  }
}
```

## prints {"mode":"minify"}: code

```
class Reflection{get attributes(){return this.#parseAttributes()}#parseAttributes(){111}}
```

## prints {"mode":"copy"}: code

```
class Reflection {
  get attributes() {
    return this.#parseAttributes()
  }

  #parseAttributes() {
    111;
  }
}

```
