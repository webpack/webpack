## tokenizes: tokens

```
name[0,7] .[7,8] name[8,22] ([22,23] name[23,28] .[28,29] name[29,38] ,[38,39] string[39,47|40,46]="concat" )[47,48] ;[48,49] name[49,56] .[56,57] name[57,71] ([71,72] name[72,76] ,[76,77] name[77,78] )[78,79] ;[79,80] name[80,81] =[81,82] [[82,83] [[83,84] num[84,85] ][85,86] .[86,87] name[87,93] ([93,94] num[94,95] )[95,96] ,[96,97] name[97,101] .[101,102] name[102,106] ([106,107] num[107,108] )[108,109] ][109,110] end=110
```

## parses: tree

```
Program[0,110] sourceType="module"
  body[0]: ExpressionStatement[0,49]
    expression: CallExpression[0,48]
      callee: MemberExpression[0,22]
        object: Identifier[0,7] name="Reflect"
        property: Identifier[8,22] name="deleteProperty"
      arguments[0]: MemberExpression[23,38]
        object: Identifier[23,28] name="Array"
        property: Identifier[29,38] name="prototype"
      arguments[1]: Literal[39,47] value="concat" raw="\"concat\""
  body[1]: ExpressionStatement[49,80]
    expression: CallExpression[49,79]
      callee: MemberExpression[49,71]
        object: Identifier[49,56] name="Reflect"
        property: Identifier[57,71] name="setPrototypeOf"
      arguments[0]: Identifier[72,76] name="Math"
      arguments[1]: Identifier[77,78] name="p"
  body[2]: ExpressionStatement[80,110]
    expression: AssignmentExpression[80,110] operator="="
      left: Identifier[80,81] name="x"
      right: ArrayExpression[82,110]
        elements[0]: CallExpression[83,96]
          callee: MemberExpression[83,93]
            object: ArrayExpression[83,86]
              elements: Literal[84,85] value=1 raw="1"
            property: Identifier[87,93] name="concat"
          arguments: Literal[94,95] value=2 raw="2"
        elements[1]: CallExpression[97,109]
          callee: MemberExpression[97,106]
            object: Identifier[97,101] name="Math"
            property: Identifier[102,106] name="sign"
          arguments: Literal[107,108] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Reflect.deleteProperty(Array.prototype, "concat");
Reflect.setPrototypeOf(Math, p);
x = [[1].concat(2), Math.sign(1)];
```

## prints {"mode":"minify"}: code

```
Reflect.deleteProperty(Array.prototype,"concat");Reflect.setPrototypeOf(Math,p);x=[[1].concat(2),Math.sign(1)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Reflect.deleteProperty(Array.prototype,"concat"),Reflect.setPrototypeOf(Math,p),x=[[1].concat(2),Math.sign(1)];
```

## prints {"mode":"copy"}: code

```
Reflect.deleteProperty(Array.prototype,"concat");Reflect.setPrototypeOf(Math,p);x=[[1].concat(2),Math.sign(1)]
```
