## tokenizes: tokens

```
class[0,5] name[6,10] {[11,12] name[14,19] ([19,20] )[20,21] {[22,23] return[26,32] num[33,34] ;[34,35] }[37,38] }[39,40] name[41,48] .[48,49] name[49,52] ([52,53] new[53,56] name[57,61] ([61,62] )[62,63] .[63,64] name[64,69] ([69,70] )[70,71] )[71,72] ;[72,73] class[74,79] name[80,85] {[86,87] name[89,94] ([94,95] )[95,96] {[97,98] return[101,107] num[108,109] ;[109,110] }[112,113] }[114,115] name[116,123] .[123,124] name[124,127] ([127,128] new[128,131] name[132,137] ([137,138] )[138,139] .[139,140] name[140,145] ([145,146] )[146,147] )[147,148] ;[148,149] end=150
```

## parses: tree

```
Program[0,150] sourceType="module"
  body[0]: ClassDeclaration[0,40]
    id: Identifier[6,10] name="Kept"
    body: ClassBody[11,40]
      body: MethodDefinition[14,38] kind="method"
        key: Identifier[14,19] name="value"
        value: FunctionExpression[19,38]
          body: BlockStatement[22,38]
            body: ReturnStatement[26,35]
              argument: Literal[33,34] value=1 raw="1"
  body[1]: ExpressionStatement[41,73]
    expression: CallExpression[41,72]
      callee: MemberExpression[41,52]
        object: Identifier[41,48] name="console"
        property: Identifier[49,52] name="log"
      arguments: CallExpression[53,71]
        callee: MemberExpression[53,69]
          object: NewExpression[53,63]
            callee: Identifier[57,61] name="Kept"
          property: Identifier[64,69] name="value"
  body[2]: ClassDeclaration[74,115]
    id: Identifier[80,85] name="Moved"
    body: ClassBody[86,115]
      body: MethodDefinition[89,113] kind="method"
        key: Identifier[89,94] name="value"
        value: FunctionExpression[94,113]
          body: BlockStatement[97,113]
            body: ReturnStatement[101,110]
              argument: Literal[108,109] value=2 raw="2"
  body[3]: ExpressionStatement[116,149]
    expression: CallExpression[116,148]
      callee: MemberExpression[116,127]
        object: Identifier[116,123] name="console"
        property: Identifier[124,127] name="log"
      arguments: CallExpression[128,147]
        callee: MemberExpression[128,145]
          object: NewExpression[128,139]
            callee: Identifier[132,137] name="Moved"
          property: Identifier[140,145] name="value"
```

## prints {"mode":"beautify"}: code

```
class Kept {
  value() {
    return 1;
  }
}
console.log((new Kept()).value());
class Moved {
  value() {
    return 2;
  }
}
console.log((new Moved()).value());
```

## prints {"mode":"minify"}: code

```
class Kept{value(){return 1}}console.log((new Kept).value());class Moved{value(){return 2}}console.log((new Moved).value());
```

## prints {"mode":"minify","compress":{"topRetain":"Kept"},"mangle":false}: code

```
class Kept{value(){return 1}}console.log((new Kept).value()),console.log((new class{value(){return 2}}).value());
```

## prints {"mode":"minify","compress":{"topRetain":["Kept"]},"mangle":{"toplevel":true}}: code

```
class e{value(){return 1}}console.log((new e).value()),console.log((new class{value(){return 2}}).value());
```

## prints {"mode":"minify","compress":{"toplevel":false,"topRetain":"Kept"},"mangle":false}: code

```
class Kept{value(){return 1}}console.log((new Kept).value());class Moved{value(){return 2}}console.log((new Moved).value());
```

## prints {"mode":"copy"}: code

```
class Kept {
	value() {
		return 1;
	}
}
console.log(new Kept().value());
class Moved {
	value() {
		return 2;
	}
}
console.log(new Moved().value());

```
