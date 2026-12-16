## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] :[3,4] name[4,10] .[10,11] name[11,15] }[15,16] =[16,17] {[17,18] name[18,19] :[19,20] function[20,28] ([28,29] )[29,30] {[30,31] return[31,37] [[38,39] string[39,42|40,41]="w" ][42,43] }[43,44] }[44,45] )[45,46] ;[46,47] name[47,54] .[54,55] name[55,58] ([58,59] name[59,65] .[65,66] name[66,70] ([70,71] {[71,72] name[72,73] :[73,74] num[74,75] ,[75,76] name[76,77] :[77,78] num[78,79] }[79,80] )[80,81] .[81,82] name[82,86] ([86,87] )[87,88] ,[88,89] name[90,96] .[96,97] name[97,103] ([103,104] {[104,105] name[105,106] :[106,107] num[107,108] }[108,109] )[109,110] .[110,111] name[111,115] ([115,116] )[116,117] ,[117,118] name[119,125] .[125,126] name[126,133] ([133,134] {[134,135] name[135,136] :[136,137] num[137,138] }[138,139] )[139,140] .[140,141] name[141,145] ([145,146] )[146,147] )[147,148] ;[148,149] end=149
```

## parses: tree

```
Program[0,149] sourceType="module"
  body[0]: ExpressionStatement[0,47]
    expression: AssignmentExpression[1,45] operator="="
      left: ObjectPattern[1,16]
        properties: Property[2,15] kind="init"
          key: Identifier[2,3] name="v"
          value: MemberExpression[4,15]
            object: Identifier[4,10] name="Object"
            property: Identifier[11,15] name="keys"
      right: ObjectExpression[17,45]
        properties: Property[18,44] kind="init"
          key: Identifier[18,19] name="v"
          value: FunctionExpression[20,44]
            body: BlockStatement[30,44]
              body: ReturnStatement[31,43]
                argument: ArrayExpression[38,43]
                  elements: Literal[39,42] value="w" raw="'w'"
  body[1]: ExpressionStatement[47,149]
    expression: CallExpression[47,148]
      callee: MemberExpression[47,58]
        object: Identifier[47,54] name="console"
        property: Identifier[55,58] name="log"
      arguments[0]: CallExpression[59,88]
        callee: MemberExpression[59,86]
          object: CallExpression[59,81]
            callee: MemberExpression[59,70]
              object: Identifier[59,65] name="Object"
              property: Identifier[66,70] name="keys"
            arguments: ObjectExpression[71,80]
              properties[0]: Property[72,75] kind="init"
                key: Identifier[72,73] name="a"
                value: Literal[74,75] value=1 raw="1"
              properties[1]: Property[76,79] kind="init"
                key: Identifier[76,77] name="b"
                value: Literal[78,79] value=2 raw="2"
          property: Identifier[82,86] name="join"
      arguments[1]: CallExpression[90,117]
        callee: MemberExpression[90,115]
          object: CallExpression[90,110]
            callee: MemberExpression[90,103]
              object: Identifier[90,96] name="Object"
              property: Identifier[97,103] name="values"
            arguments: ObjectExpression[104,109]
              properties: Property[105,108] kind="init"
                key: Identifier[105,106] name="a"
                value: Literal[107,108] value=3 raw="3"
          property: Identifier[111,115] name="join"
      arguments[2]: CallExpression[119,147]
        callee: MemberExpression[119,145]
          object: CallExpression[119,140]
            callee: MemberExpression[119,133]
              object: Identifier[119,125] name="Object"
              property: Identifier[126,133] name="entries"
            arguments: ObjectExpression[134,139]
              properties: Property[135,138] kind="init"
                key: Identifier[135,136] name="c"
                value: Literal[137,138] value=4 raw="4"
          property: Identifier[141,145] name="join"
```

## prints {"mode":"beautify"}: code

```
(
  { v: Object.keys } = {
    v: function () {
      return ["w"];
    },
  }
);
console.log(
  Object.keys({ a: 1, b: 2 }).join(),
  Object.values({ a: 3 }).join(),
  Object.entries({ c: 4 }).join()
);
```

## prints {"mode":"minify"}: code

```
({v:Object.keys}={v:function(){return["w"]}});console.log(Object.keys({a:1,b:2}).join(),Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
({v:Object.keys}={v:function(){return["w"]}}),console.log(Object.keys({a:1,b:2}).join(),Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"copy"}: code

```
({v:Object.keys}={v:function(){return ['w']}});console.log(Object.keys({a:1,b:2}).join(), Object.values({a:3}).join(), Object.entries({c:4}).join());
```
