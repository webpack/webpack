## tokenizes: tokens

```
var[0,3] name[4,8] =[8,9] [[9,10] ][10,11] ,[11,12] name[12,18] =[18,19] {[19,20] name[20,27] ([27,28] )[28,29] {[29,30] name[30,34] .[34,35] name[35,39] ([39,40] string[40,57|41,56]="must not coerce" )[57,58] ;[58,59] return[59,65] null[66,70] }[70,71] }[71,72] ,[72,73] name[73,74] ;[74,75] ([75,76] name[76,77] =[77,78] name[78,84] )[84,85] ==/!=/===/!==[85,87] null[87,91] ||[91,93] name[93,97] .[97,98] name[98,102] ([102,103] string[103,113|104,112]="fallback" )[113,114] ;[114,115] name[115,122] .[122,123] name[123,126] ([126,127] name[127,131] .[131,132] name[132,141] ([141,142] [[142,143] name[143,144] ==/!=/===/!==[144,147] name[147,153] ,[153,154] name[154,158] ][158,159] )[159,160] )[160,161] ;[161,162] end=163
```

## parses: tree

```
Program[0,163] sourceType="module"
  body[0]: VariableDeclaration[0,75] kind="var"
    declarations[0]: VariableDeclarator[4,11]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[9,11]
    declarations[1]: VariableDeclarator[12,72]
      id: Identifier[12,18] name="object"
      init: ObjectExpression[19,72]
        properties: Property[20,71] method kind="init"
          key: Identifier[20,27] name="valueOf"
          value: FunctionExpression[27,71]
            body: BlockStatement[29,71]
              body[0]: ExpressionStatement[30,59]
                expression: CallExpression[30,58]
                  callee: MemberExpression[30,39]
                    object: Identifier[30,34] name="seen"
                    property: Identifier[35,39] name="push"
                  arguments: Literal[40,57] value="must not coerce" raw="\"must not coerce\""
              body[1]: ReturnStatement[59,70]
                argument: Literal[66,70] raw="null"
    declarations[2]: VariableDeclarator[73,74]
      id: Identifier[73,74] name="a"
  body[1]: ExpressionStatement[75,115]
    expression: LogicalExpression[75,114] operator="||"
      left: BinaryExpression[75,91] operator="!="
        left: AssignmentExpression[76,84] operator="="
          left: Identifier[76,77] name="a"
          right: Identifier[78,84] name="object"
        right: Literal[87,91] raw="null"
      right: CallExpression[93,114]
        callee: MemberExpression[93,102]
          object: Identifier[93,97] name="seen"
          property: Identifier[98,102] name="push"
        arguments: Literal[103,113] value="fallback" raw="\"fallback\""
  body[2]: ExpressionStatement[115,162]
    expression: CallExpression[115,161]
      callee: MemberExpression[115,126]
        object: Identifier[115,122] name="console"
        property: Identifier[123,126] name="log"
      arguments: CallExpression[127,160]
        callee: MemberExpression[127,141]
          object: Identifier[127,131] name="JSON"
          property: Identifier[132,141] name="stringify"
        arguments: ArrayExpression[142,159]
          elements[0]: BinaryExpression[143,153] operator="==="
            left: Identifier[143,144] name="a"
            right: Identifier[147,153] name="object"
          elements[1]: Identifier[154,158] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen = [],
object =
  {
    valueOf() {
      seen.push("must not coerce");
      return null;
    }
  },
a;
(a = object) != null || seen.push("fallback");
console.log(JSON.stringify([a === object, seen]));
```

## prints {"mode":"minify"}: code

```
var seen=[],object={valueOf(){seen.push("must not coerce");return null}},a;(a=object)!=null||seen.push("fallback");console.log(JSON.stringify([a===object,seen]));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":false,"ecma":2020}: code

```
var seen=[],object={valueOf:()=>(seen.push(`must not coerce`),null)},a;(a=object)??seen.push(`fallback`),console.log(JSON.stringify([a===object,seen]));
```

## prints {"mode":"copy"}: code

```
var seen=[],object={valueOf(){seen.push("must not coerce");return null}},a;(a=object)!=null||seen.push("fallback");console.log(JSON.stringify([a===object,seen]));

```
