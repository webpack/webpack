## tokenizes: tokens

```
comment[0,8|2,8|0,2]// const[9,14] name[15,16] =[17,18] {[19,20] string[23,31|24,30]="ℹ" :[31,32] string[33,69|34,68]="why \"\\u2139\" is converted to \"i\"?" ,[69,70] }[71,72] ;[72,73] const[75,80] name[81,82] =[83,84] {[85,86] string[89,115|90,114]="fisker" :[115,116] string[117,143|118,142]="fisker" ,[143,144] }[145,146] ;[146,147] end=148
```

## parses: tree

```
Program[0,148] sourceType="module"
  body[0]: VariableDeclaration[9,73] kind="const"
    declarations: VariableDeclarator[15,72]
      id: Identifier[15,16] name="a"
      init: ObjectExpression[19,72]
        properties: Property[23,69] kind="init"
          key: Literal[23,31] value="ℹ" raw="'\\u2139'"
          value: Literal[33,69] value="why \"\\u2139\" is converted to \"i\"?" raw="'why \"\\\\u2139\" is converted to \"i\"?'"
  body[1]: VariableDeclaration[75,147] kind="const"
    declarations: VariableDeclarator[81,146]
      id: Identifier[81,82] name="b"
      init: ObjectExpression[85,146]
        properties: Property[89,143] kind="init"
          key: Literal[89,115] value="fisker" raw="\"\\x66\\x69\\x73\\x6b\\x65\\x72\""
          value: Literal[117,143] value="fisker" raw="\"\\x66\\x69\\x73\\x6b\\x65\\x72\""
```

## prints {"mode":"beautify"}: code

```
const a = {
  "ℹ": 'why "\\u2139" is converted to "i"?',
};

const b = {
  fisker: "fisker",
};
```

## prints {"mode":"minify"}: code

```
const a={"ℹ":'why "\\u2139" is converted to "i"?'};const b={fisker:"fisker"};
```

## prints {"mode":"copy"}: code

```
// #6235
const a = {
  '\u2139': 'why "\\u2139" is converted to "i"?',
};

const b = {
  "\x66\x69\x73\x6b\x65\x72": "\x66\x69\x73\x6b\x65\x72",
};

```
