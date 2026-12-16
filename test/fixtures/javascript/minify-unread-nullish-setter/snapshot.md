## tokenizes: tokens

```
var[0,3] name[4,8] =[8,9] [[9,10] ][10,11] ,[11,12] name[12,18] =[18,19] {[19,20] name[20,23] name[24,29] ([29,30] name[30,31] )[31,32] {[32,33] name[33,37] .[37,38] name[38,42] ([42,43] string[43,49|44,48]="set:" +/-[49,50] name[50,51] )[51,52] }[52,53] ,[53,54] name[54,57] name[58,63] ([63,64] )[64,65] {[65,66] throw[66,71] name[72,77] ([77,78] string[78,93|79,92]="must not read" )[93,94] }[94,95] }[95,96] ;[96,97] function[97,105] name[106,114] ([114,115] )[115,116] {[116,117] name[117,121] .[121,122] name[122,126] ([126,127] string[127,137|128,136]="fallback" )[137,138] }[138,139] ([139,140] name[140,146] .[146,147] name[147,152] =[152,153] num[153,154] )[154,155] ==/!=/===/!==[155,157] null[157,161] ||[161,163] name[163,171] ([171,172] )[172,173] ;[173,174] ([174,175] name[175,181] .[181,182] name[182,187] =[187,188] null[188,192] )[192,193] ==/!=/===/!==[193,195] null[195,199] ||[199,201] name[201,209] ([209,210] )[210,211] ;[211,212] name[212,219] .[219,220] name[220,223] ([223,224] name[224,228] .[228,229] name[229,238] ([238,239] name[239,243] )[243,244] )[244,245] ;[245,246] end=247
```

## parses: tree

```
Program[0,247] sourceType="module"
  body[0]: VariableDeclaration[0,97] kind="var"
    declarations[0]: VariableDeclarator[4,11]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[9,11]
    declarations[1]: VariableDeclarator[12,96]
      id: Identifier[12,18] name="object"
      init: ObjectExpression[19,96]
        properties[0]: Property[20,53] kind="set"
          key: Identifier[24,29] name="value"
          value: FunctionExpression[29,53]
            params: Identifier[30,31] name="v"
            body: BlockStatement[32,53]
              body: ExpressionStatement[33,52]
                expression: CallExpression[33,52]
                  callee: MemberExpression[33,42]
                    object: Identifier[33,37] name="seen"
                    property: Identifier[38,42] name="push"
                  arguments: BinaryExpression[43,51] operator="+"
                    left: Literal[43,49] value="set:" raw="\"set:\""
                    right: Identifier[50,51] name="v"
        properties[1]: Property[54,95] kind="get"
          key: Identifier[58,63] name="value"
          value: FunctionExpression[63,95]
            body: BlockStatement[65,95]
              body: ThrowStatement[66,94]
                argument: CallExpression[72,94]
                  callee: Identifier[72,77] name="Error"
                  arguments: Literal[78,93] value="must not read" raw="\"must not read\""
  body[1]: FunctionDeclaration[97,139]
    id: Identifier[106,114] name="fallback"
    body: BlockStatement[116,139]
      body: ExpressionStatement[117,138]
        expression: CallExpression[117,138]
          callee: MemberExpression[117,126]
            object: Identifier[117,121] name="seen"
            property: Identifier[122,126] name="push"
          arguments: Literal[127,137] value="fallback" raw="\"fallback\""
  body[2]: ExpressionStatement[139,174]
    expression: LogicalExpression[139,173] operator="||"
      left: BinaryExpression[139,161] operator="!="
        left: AssignmentExpression[140,154] operator="="
          left: MemberExpression[140,152]
            object: Identifier[140,146] name="object"
            property: Identifier[147,152] name="value"
          right: Literal[153,154] value=2 raw="2"
        right: Literal[157,161] raw="null"
      right: CallExpression[163,173]
        callee: Identifier[163,171] name="fallback"
  body[3]: ExpressionStatement[174,212]
    expression: LogicalExpression[174,211] operator="||"
      left: BinaryExpression[174,199] operator="!="
        left: AssignmentExpression[175,192] operator="="
          left: MemberExpression[175,187]
            object: Identifier[175,181] name="object"
            property: Identifier[182,187] name="value"
          right: Literal[188,192] raw="null"
        right: Literal[195,199] raw="null"
      right: CallExpression[201,211]
        callee: Identifier[201,209] name="fallback"
  body[4]: ExpressionStatement[212,246]
    expression: CallExpression[212,245]
      callee: MemberExpression[212,223]
        object: Identifier[212,219] name="console"
        property: Identifier[220,223] name="log"
      arguments: CallExpression[224,244]
        callee: MemberExpression[224,238]
          object: Identifier[224,228] name="JSON"
          property: Identifier[229,238] name="stringify"
        arguments: Identifier[239,243] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen = [],
object =
  {
    set value(v) {
      seen.push("set:" + v);
    },
    get value() {
      throw Error("must not read");
    }
  };
function fallback() {
  seen.push("fallback");
}
(object.value = 2) != null || fallback();
(object.value = null) != null || fallback();
console.log(JSON.stringify(seen));
```

## prints {"mode":"minify"}: code

```
var seen=[],object={set value(v){seen.push("set:"+v)},get value(){throw Error("must not read")}};function fallback(){seen.push("fallback")}(object.value=2)!=null||fallback();(object.value=null)!=null||fallback();console.log(JSON.stringify(seen));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":false,"ecma":2020}: code

```
var seen=[],object={set value(v){seen.push(`set:`+v)},get value(){throw Error(`must not read`)}};function fallback(){seen.push(`fallback`)}(object.value=2)??fallback(),(object.value=null)??fallback(),console.log(JSON.stringify(seen));
```

## prints {"mode":"copy"}: code

```
var seen=[],object={set value(v){seen.push("set:"+v)},get value(){throw Error("must not read")}};function fallback(){seen.push("fallback")}(object.value=2)!=null||fallback();(object.value=null)!=null||fallback();console.log(JSON.stringify(seen));

```
