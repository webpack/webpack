## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] string[18,29|19,28]="undefined" ,[29,30] name[30,34] =[34,35] [[35,36] ][36,37] ;[37,38] function[38,46] name[47,52] ([52,53] name[53,58] )[58,59] {[59,60] return[60,66] typeof[67,73] name[74,79] ==/!=/===/!==[79,82] name[82,83] }[83,84] name[84,91] .[91,92] name[92,95] ([95,96] name[96,101] ([101,102] name[102,111] )[111,112] )[112,113] ;[113,114] name[114,115] =[115,116] string[116,124|117,123]="object" ;[124,125] name[125,132] .[132,133] name[133,136] ([136,137] name[137,142] ([142,143] {[143,144] }[144,145] )[145,146] )[146,147] ;[147,148] function[148,156] name[157,163] ([163,164] )[164,165] {[165,166] name[166,167] =[167,168] string[168,176|169,175]="number" ;[176,177] name[177,181] .[181,182] name[182,186] ([186,187] string[187,195|188,194]="change" )[195,196] ;[196,197] return[197,203] num[204,205] }[205,206] name[206,213] .[213,214] name[214,217] ([217,218] typeof[218,224] name[225,231] ([231,232] )[232,233] ==/!=/===/!==[233,236] name[236,237] ,[237,238] name[238,242] .[242,243] name[243,247] ([247,248] string[248,251|249,250]="," )[251,252] )[252,253] }[253,254] )[254,255] ([255,256] )[256,257] ;[257,258] end=259
```

## parses: tree

```
Program[0,259] sourceType="module"
  body: ExpressionStatement[0,258]
    expression: CallExpression[0,257]
      callee: FunctionExpression[1,254]
        body: BlockStatement[11,254]
          body[0]: VariableDeclaration[12,38] kind="var"
            declarations[0]: VariableDeclarator[16,29]
              id: Identifier[16,17] name="U"
              init: Literal[18,29] value="undefined" raw="\"undefined\""
            declarations[1]: VariableDeclarator[30,37]
              id: Identifier[30,34] name="seen"
              init: ArrayExpression[35,37]
          body[1]: FunctionDeclaration[38,84]
            id: Identifier[47,52] name="check"
            params: Identifier[53,58] name="value"
            body: BlockStatement[59,84]
              body: ReturnStatement[60,83]
                argument: BinaryExpression[67,83] operator="==="
                  left: UnaryExpression[67,79] prefix operator="typeof"
                    argument: Identifier[74,79] name="value"
                  right: Identifier[82,83] name="U"
          body[2]: ExpressionStatement[84,114]
            expression: CallExpression[84,113]
              callee: MemberExpression[84,95]
                object: Identifier[84,91] name="console"
                property: Identifier[92,95] name="log"
              arguments: CallExpression[96,112]
                callee: Identifier[96,101] name="check"
                arguments: Identifier[102,111] name="undefined"
          body[3]: ExpressionStatement[114,125]
            expression: AssignmentExpression[114,124] operator="="
              left: Identifier[114,115] name="U"
              right: Literal[116,124] value="object" raw="\"object\""
          body[4]: ExpressionStatement[125,148]
            expression: CallExpression[125,147]
              callee: MemberExpression[125,136]
                object: Identifier[125,132] name="console"
                property: Identifier[133,136] name="log"
              arguments: CallExpression[137,146]
                callee: Identifier[137,142] name="check"
                arguments: ObjectExpression[143,145]
          body[5]: FunctionDeclaration[148,206]
            id: Identifier[157,163] name="change"
            body: BlockStatement[165,206]
              body[0]: ExpressionStatement[166,177]
                expression: AssignmentExpression[166,176] operator="="
                  left: Identifier[166,167] name="U"
                  right: Literal[168,176] value="number" raw="\"number\""
              body[1]: ExpressionStatement[177,197]
                expression: CallExpression[177,196]
                  callee: MemberExpression[177,186]
                    object: Identifier[177,181] name="seen"
                    property: Identifier[182,186] name="push"
                  arguments: Literal[187,195] value="change" raw="\"change\""
              body[2]: ReturnStatement[197,205]
                argument: Literal[204,205] value=1 raw="1"
          body[6]: ExpressionStatement[206,253]
            expression: CallExpression[206,253]
              callee: MemberExpression[206,217]
                object: Identifier[206,213] name="console"
                property: Identifier[214,217] name="log"
              arguments[0]: BinaryExpression[218,237] operator="==="
                left: UnaryExpression[218,233] prefix operator="typeof"
                  argument: CallExpression[225,233]
                    callee: Identifier[225,231] name="change"
                right: Identifier[236,237] name="U"
              arguments[1]: CallExpression[238,252]
                callee: MemberExpression[238,247]
                  object: Identifier[238,242] name="seen"
                  property: Identifier[243,247] name="join"
                arguments: Literal[248,251] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var U = "undefined", seen = [];
    function check(value) {
      return typeof value === U;
    }
    console.log(check(undefined));
    U = "object";
    console.log(check({}));
    function change() {
      U = "number";
      seen.push("change");
      return 1;
    }
    console.log(typeof change() === U, seen.join(","));
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var U="undefined",seen=[];function check(value){return typeof value===U}console.log(check(undefined));U="object";console.log(check({}));function change(){U="number";seen.push("change");return 1}console.log(typeof change()===U,seen.join(","))})();
```

## prints {"compress":{"defaults":true,"passes":2,"pure_getters":false},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
!function(){var U=`undefined`,seen=[];function check(value){return typeof value===U}console.log(check(void 0)),U=`object`,console.log(check({})),console.log(typeof(U=`number`,seen.push(`change`),1)===U,seen.join(`,`))}();
```

## prints {"mode":"copy"}: code

```
(function(){var U="undefined",seen=[];function check(value){return typeof value===U}console.log(check(undefined));U="object";console.log(check({}));function change(){U="number";seen.push("change");return 1}console.log(typeof change()===U,seen.join(","))})();

```
