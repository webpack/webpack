## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,20] =[20,21] [[21,22] ][22,23] ,[23,24] name[24,30] =[30,31] {[31,32] name[32,35] name[36,37] ([37,38] )[38,39] {[39,40] name[40,44] .[44,45] name[45,49] ([49,50] string[50,57|51,56]="get U" )[57,58] ;[58,59] return[59,65] string[66,77|67,76]="undefined" }[77,78] }[78,79] ,[79,80] name[80,85] ;[85,86] function[86,94] name[95,98] ([98,99] )[99,100] {[100,101] name[101,105] .[105,106] name[106,110] ([110,111] string[111,116|112,115]="rhs" )[116,117] ;[117,118] return[118,124] string[125,136|126,135]="undefined" }[136,137] name[137,144] .[144,145] name[145,148] ([148,149] typeof[149,155] name[156,161] ==/!=/===/!==[161,164] name[164,170] .[170,171] name[171,172] ,[172,173] typeof[173,179] name[180,185] ==/!=/===/!==[185,188] name[188,191] ([191,192] )[192,193] ,[193,194] name[194,198] .[198,199] name[199,203] ([203,204] string[204,207|205,206]="," )[207,208] )[208,209] ;[209,210] try[210,213] {[213,214] name[214,221] .[221,222] name[222,225] ([225,226] typeof[226,232] name[233,238] ==/!=/===/!==[238,241] ([241,242] function[242,250] ([250,251] )[251,252] {[252,253] name[253,257] .[257,258] name[258,262] ([262,263] string[263,270|264,269]="throw" )[270,271] ;[271,272] throw[272,277] name[278,283] ([283,284] string[284,289|285,288]="rhs" )[289,290] }[290,291] )[291,292] ([292,293] )[293,294] )[294,295] }[295,296] catch[296,301] ([301,302] name[302,307] )[307,308] {[308,309] name[309,316] .[316,317] name[317,320] ([320,321] name[321,326] .[326,327] name[327,334] ,[334,335] name[335,339] .[339,340] name[340,344] ([344,345] string[345,348|346,347]="," )[348,349] )[349,350] }[350,351] }[351,352] )[352,353] ([353,354] )[354,355] ;[355,356] end=357
```

## parses: tree

```
Program[0,357] sourceType="module"
  body: ExpressionStatement[0,356]
    expression: CallExpression[0,355]
      callee: FunctionExpression[1,352]
        body: BlockStatement[11,352]
          body[0]: VariableDeclaration[12,86] kind="var"
            declarations[0]: VariableDeclarator[16,23]
              id: Identifier[16,20] name="seen"
              init: ArrayExpression[21,23]
            declarations[1]: VariableDeclarator[24,79]
              id: Identifier[24,30] name="holder"
              init: ObjectExpression[31,79]
                properties: Property[32,78] kind="get"
                  key: Identifier[36,37] name="U"
                  value: FunctionExpression[37,78]
                    body: BlockStatement[39,78]
                      body[0]: ExpressionStatement[40,59]
                        expression: CallExpression[40,58]
                          callee: MemberExpression[40,49]
                            object: Identifier[40,44] name="seen"
                            property: Identifier[45,49] name="push"
                          arguments: Literal[50,57] value="get U" raw="\"get U\""
                      body[1]: ReturnStatement[59,77]
                        argument: Literal[66,77] value="undefined" raw="\"undefined\""
            declarations[2]: VariableDeclarator[80,85]
              id: Identifier[80,85] name="value"
          body[1]: FunctionDeclaration[86,137]
            id: Identifier[95,98] name="rhs"
            body: BlockStatement[100,137]
              body[0]: ExpressionStatement[101,118]
                expression: CallExpression[101,117]
                  callee: MemberExpression[101,110]
                    object: Identifier[101,105] name="seen"
                    property: Identifier[106,110] name="push"
                  arguments: Literal[111,116] value="rhs" raw="\"rhs\""
              body[1]: ReturnStatement[118,136]
                argument: Literal[125,136] value="undefined" raw="\"undefined\""
          body[2]: ExpressionStatement[137,210]
            expression: CallExpression[137,209]
              callee: MemberExpression[137,148]
                object: Identifier[137,144] name="console"
                property: Identifier[145,148] name="log"
              arguments[0]: BinaryExpression[149,172] operator="==="
                left: UnaryExpression[149,161] prefix operator="typeof"
                  argument: Identifier[156,161] name="value"
                right: MemberExpression[164,172]
                  object: Identifier[164,170] name="holder"
                  property: Identifier[171,172] name="U"
              arguments[1]: BinaryExpression[173,193] operator="==="
                left: UnaryExpression[173,185] prefix operator="typeof"
                  argument: Identifier[180,185] name="value"
                right: CallExpression[188,193]
                  callee: Identifier[188,191] name="rhs"
              arguments[2]: CallExpression[194,208]
                callee: MemberExpression[194,203]
                  object: Identifier[194,198] name="seen"
                  property: Identifier[199,203] name="join"
                arguments: Literal[204,207] value="," raw="\",\""
          body[3]: TryStatement[210,351]
            block: BlockStatement[213,296]
              body: ExpressionStatement[214,295]
                expression: CallExpression[214,295]
                  callee: MemberExpression[214,225]
                    object: Identifier[214,221] name="console"
                    property: Identifier[222,225] name="log"
                  arguments: BinaryExpression[226,294] operator="==="
                    left: UnaryExpression[226,238] prefix operator="typeof"
                      argument: Identifier[233,238] name="value"
                    right: CallExpression[241,294]
                      callee: FunctionExpression[242,291]
                        body: BlockStatement[252,291]
                          body[0]: ExpressionStatement[253,272]
                            expression: CallExpression[253,271]
                              callee: MemberExpression[253,262]
                                object: Identifier[253,257] name="seen"
                                property: Identifier[258,262] name="push"
                              arguments: Literal[263,270] value="throw" raw="\"throw\""
                          body[1]: ThrowStatement[272,290]
                            argument: CallExpression[278,290]
                              callee: Identifier[278,283] name="Error"
                              arguments: Literal[284,289] value="rhs" raw="\"rhs\""
            handler: CatchClause[296,351]
              param: Identifier[302,307] name="error"
              body: BlockStatement[308,351]
                body: ExpressionStatement[309,350]
                  expression: CallExpression[309,350]
                    callee: MemberExpression[309,320]
                      object: Identifier[309,316] name="console"
                      property: Identifier[317,320] name="log"
                    arguments[0]: MemberExpression[321,334]
                      object: Identifier[321,326] name="error"
                      property: Identifier[327,334] name="message"
                    arguments[1]: CallExpression[335,349]
                      callee: MemberExpression[335,344]
                        object: Identifier[335,339] name="seen"
                        property: Identifier[340,344] name="join"
                      arguments: Literal[345,348] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    var seen = [],
    holder =
      {
        get U() {
          seen.push("get U");
          return "undefined";
        }
      },
    value;
    function rhs() {
      seen.push("rhs");
      return "undefined";
    }
    console.log(
      typeof value === holder.U,
      typeof value === rhs(),
      seen.join(",")
    );
    try {
      console.log(
        typeof value ===
          function() {
            seen.push("throw");
            throw Error("rhs");
          }()
      );
    } catch (error) {
      console.log(error.message, seen.join(","));
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var seen=[],holder={get U(){seen.push("get U");return"undefined"}},value;function rhs(){seen.push("rhs");return"undefined"}console.log(typeof value===holder.U,typeof value===rhs(),seen.join(","));try{console.log(typeof value===function(){seen.push("throw");throw Error("rhs")}())}catch(error){console.log(error.message,seen.join(","))}})();
```

## prints {"compress":{"defaults":true,"passes":2,"pure_getters":false},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
!function(){var seen=[],holder={get U(){seen.push(`get U`);return`undefined`}};console.log(`undefined`===holder.U,`undefined`===(seen.push(`rhs`),`undefined`),seen.join(`,`));try{console.log(`undefined`===function(){seen.push(`throw`);throw Error(`rhs`)}())}catch(error){console.log(error.message,seen.join(`,`))}}();
```

## prints {"mode":"copy"}: code

```
(function(){var seen=[],holder={get U(){seen.push("get U");return "undefined"}},value;function rhs(){seen.push("rhs");return "undefined"}console.log(typeof value===holder.U,typeof value===rhs(),seen.join(","));try{console.log(typeof value===(function(){seen.push("throw");throw Error("rhs")})())}catch(error){console.log(error.message,seen.join(","))}})();

```
