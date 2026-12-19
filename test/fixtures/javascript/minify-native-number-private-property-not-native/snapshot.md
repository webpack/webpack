## tokenizes: tokens

```
class[0,5] name[6,7] {[7,8] name[8,14] privateId[15,23|16,23]="toFixed" ([23,24] )[24,25] {[25,26] return[26,32] string[33,42|34,41]="private" }[42,43] name[43,49] name[50,53] ([53,54] )[54,55] {[55,56] return[56,62] this[63,67] .[67,68] privateId[68,76|69,76]="toFixed" ([76,77] +/-[77,78] num[78,79] )[79,80] }[80,81] }[81,82] name[82,89] .[89,90] name[90,93] ([93,94] name[94,95] .[95,96] name[96,99] ([99,100] )[100,101] )[101,102] ;[102,103] name[103,110] .[110,111] name[111,114] ([114,115] string[115,130|116,129]="after-private" )[130,131] ;[131,132] end=133
```

## parses: tree

```
Program[0,133] sourceType="module"
  body[0]: ClassDeclaration[0,82]
    id: Identifier[6,7] name="C"
    body: ClassBody[7,82]
      body[0]: MethodDefinition[8,43] static kind="method"
        key: PrivateIdentifier[15,23] name="toFixed"
        value: FunctionExpression[23,43]
          body: BlockStatement[25,43]
            body: ReturnStatement[26,42]
              argument: Literal[33,42] value="private" raw="\"private\""
      body[1]: MethodDefinition[43,81] static kind="method"
        key: Identifier[50,53] name="run"
        value: FunctionExpression[53,81]
          body: BlockStatement[55,81]
            body: ReturnStatement[56,80]
              argument: CallExpression[63,80]
                callee: MemberExpression[63,76]
                  object: ThisExpression[63,67]
                  property: PrivateIdentifier[68,76] name="toFixed"
                arguments: UnaryExpression[77,79] prefix operator="-"
                  argument: Literal[78,79] value=1 raw="1"
  body[1]: ExpressionStatement[82,103]
    expression: CallExpression[82,102]
      callee: MemberExpression[82,93]
        object: Identifier[82,89] name="console"
        property: Identifier[90,93] name="log"
      arguments: CallExpression[94,101]
        callee: MemberExpression[94,99]
          object: Identifier[94,95] name="C"
          property: Identifier[96,99] name="run"
  body[2]: ExpressionStatement[103,132]
    expression: CallExpression[103,131]
      callee: MemberExpression[103,114]
        object: Identifier[103,110] name="console"
        property: Identifier[111,114] name="log"
      arguments: Literal[115,130] value="after-private" raw="\"after-private\""
```

## prints {"mode":"beautify"}: code

```
class C {
  static #toFixed() {
    return "private";
  }
  static run() {
    return this.#toFixed(-1);
  }
}
console.log(C.run());
console.log("after-private");
```

## prints {"mode":"minify"}: code

```
class C{static#toFixed(){return"private"}static run(){return this.#toFixed(-1)}}console.log(C.run());console.log("after-private");
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2022}: code

```
class C{static#toFixed(){return`private`}static run(){return this.#toFixed(-1)}}console.log(C.run()),console.log(`after-private`);
```

## prints {"mode":"copy"}: code

```
class C{static #toFixed(){return "private"}static run(){return this.#toFixed(-1)}}console.log(C.run());console.log("after-private");

```
