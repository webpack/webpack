## tokenizes: tokens

```
var[0,3] name[4,6] =[7,8] num[9,11] ;[11,12] name[13,20] .[20,21] name[21,24] ([24,25] name[25,27] )[27,28] ;[28,29] name[30,37] .[37,38] name[38,41] ([41,42] {[42,43] name[44,46] }[47,48] )[48,49] ;[49,50] name[51,58] .[58,59] name[59,62] ([62,63] string[63,67|64,66]="𐂧" )[67,68] ;[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,6] name="𐂧"
      init: Literal[9,11] value=17 raw="17"
  body[1]: ExpressionStatement[13,29]
    expression: CallExpression[13,28]
      callee: MemberExpression[13,24]
        object: Identifier[13,20] name="console"
        property: Identifier[21,24] name="log"
      arguments: Identifier[25,27] name="𐂧"
  body[2]: ExpressionStatement[30,50]
    expression: CallExpression[30,49]
      callee: MemberExpression[30,41]
        object: Identifier[30,37] name="console"
        property: Identifier[38,41] name="log"
      arguments: ObjectExpression[42,48]
        properties: Property[44,46] shorthand kind="init"
          key: Identifier[44,46] name="𐂧"
          value: Identifier[44,46] name="𐂧"
  body[3]: ExpressionStatement[51,69]
    expression: CallExpression[51,68]
      callee: MemberExpression[51,62]
        object: Identifier[51,58] name="console"
        property: Identifier[59,62] name="log"
      arguments: Literal[63,67] value="𐂧" raw="\"𐂧\""
```

## prints {"mode":"beautify"}: code

```
var 𐂧 = 17;
console.log(𐂧);
console.log({ "𐂧": 𐂧 });
console.log("𐂧");
```

## prints {"mode":"minify"}: code

```
var 𐂧=17;console.log(𐂧);console.log({"𐂧":𐂧});console.log("𐂧");
```

## prints {"mode":"minify","mangle":false,"compress":false,"sourceType":"script","format":{"asciiOnly":true,"ecma":5,"safari10":false}}: code

```
var \u{100a7}=17;console.log(\u{100a7});console.log({"\ud800\udca7":\u{100a7}});console.log("\ud800\udca7");
```

## prints {"mode":"minify","mangle":false,"compress":false,"sourceType":"script","format":{"asciiOnly":true,"ecma":2015,"safari10":false}}: code

```
var \u{100a7}=17;console.log(\u{100a7});console.log({\u{100a7}});console.log("\u{100a7}");
```

## prints {"mode":"minify","mangle":false,"compress":false,"sourceType":"script","format":{"asciiOnly":true,"ecma":2015,"safari10":true}}: code

```
var \u{100a7}=17;console.log(\u{100a7});console.log({"\ud800\udca7":\u{100a7}});console.log("\ud800\udca7");
```

## prints {"mode":"copy"}: code

```
var 𐂧 = 17;
console.log(𐂧);
console.log({ 𐂧 });
console.log("𐂧");

```
