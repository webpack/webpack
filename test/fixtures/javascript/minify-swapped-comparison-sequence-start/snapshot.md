## tokenizes: tokens

```
+/-[0,1] [[1,2] ][2,3] ,[3,4] string[5,7|6,6]="" ==/!=/===/!==[8,10] {[11,12] }[12,13] ;[13,14] +/-[15,16] [[16,17] ][17,18] ,[18,19] string[20,22|21,21]="" ==/!=/===/!==[23,25] {[26,27] name[28,35] ([35,36] )[36,37] {[38,39] name[40,47] .[47,48] name[48,51] ([51,52] string[52,61|53,60]="convert" )[61,62] ;[62,63] return[64,70] num[71,72] ;[72,73] }[74,75] }[76,77] ;[77,78] name[79,86] .[86,87] name[87,90] ([90,91] string[91,97|92,96]="done" )[97,98] ;[98,99] end=100
```

## parses: tree

```
Program[0,100] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: SequenceExpression[0,13]
      expressions[0]: UnaryExpression[0,3] prefix operator="+"
        argument: ArrayExpression[1,3]
      expressions[1]: BinaryExpression[5,13] operator="=="
        left: Literal[5,7] raw="\"\""
        right: ObjectExpression[11,13]
  body[1]: ExpressionStatement[15,78]
    expression: SequenceExpression[15,77]
      expressions[0]: UnaryExpression[15,18] prefix operator="+"
        argument: ArrayExpression[16,18]
      expressions[1]: BinaryExpression[20,77] operator="=="
        left: Literal[20,22] raw="\"\""
        right: ObjectExpression[26,77]
          properties: Property[28,75] method kind="init"
            key: Identifier[28,35] name="valueOf"
            value: FunctionExpression[35,75]
              body: BlockStatement[38,75]
                body[0]: ExpressionStatement[40,63]
                  expression: CallExpression[40,62]
                    callee: MemberExpression[40,51]
                      object: Identifier[40,47] name="console"
                      property: Identifier[48,51] name="log"
                    arguments: Literal[52,61] value="convert" raw="\"convert\""
                body[1]: ReturnStatement[64,73]
                  argument: Literal[71,72] value=1 raw="1"
  body[2]: ExpressionStatement[79,99]
    expression: CallExpression[79,98]
      callee: MemberExpression[79,90]
        object: Identifier[79,86] name="console"
        property: Identifier[87,90] name="log"
      arguments: Literal[91,97] value="done" raw="\"done\""
```

## prints {"mode":"beautify"}: code

```
+[], "" == {};
+[],
"" ==
  {
    valueOf() {
      console.log("convert");
      return 1;
    },
  };
console.log("done");
```

## prints {"mode":"minify"}: code

```
+[],""=={};+[],""=={valueOf(){console.log("convert");return 1}};console.log("done");
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":false}: code

```
({})=="",{valueOf:()=>(console.log("convert"),1)}=="",console.log("done");
```

## prints {"mode":"copy"}: code

```
+[], "" == {};
+[], "" == { valueOf() { console.log("convert"); return 1; } };
console.log("done");

```
