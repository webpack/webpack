## tokenizes: tokens

```
function[0,8] name[9,22] ([22,23] name[23,30] ,[30,31] name[32,37] )[37,38] {[39,40] function[45,53] name[54,60] ([60,61] name[61,64] )[64,65] {[66,67] var[76,79] name[80,91] =[92,93] regexp[94,101|95,99|100,101]=/[=:]/g ;[101,102] var[111,114] name[115,128] =[129,130] {[131,132] string[145,148|146,147]="=" :[148,149] string[150,154|151,153]="=0" ,[154,155] string[168,171|169,170]=":" :[171,172] string[173,177|174,176]="=2" ,[177,178] }[187,188] ;[188,189] var[198,201] name[202,215] =[216,217] name[218,221] .[221,222] name[222,229] ([229,230] name[230,241] ,[241,242] function[243,251] ([252,253] name[253,258] )[258,259] {[260,261] return[274,280] name[281,294] [[294,295] name[295,300] ][300,301] ;[301,302] }[311,312] )[312,313] ;[313,314] return[323,329] string[330,333|331,332]="$" +/-[334,335] name[336,349] ;[349,350] }[355,356] comment[362,436|364,436|362,364]// comment[441,489|443,489|441,443]// if[494,496] ([497,498] typeof[507,513] name[514,521] ==/!=/===/!==[522,525] string[526,534|527,533]="object" &&[535,537] name[546,553] ==/!=/===/!==[554,557] null[558,562] &&[563,565] name[574,581] .[581,582] name[582,585] ==/!=/===/!==[586,588] null[589,593] )[598,599] {[600,601] comment[610,625|612,625|610,612]// return[634,640] name[641,647] ([647,648] string[648,650|649,649]="" +/-[651,652] name[653,660] .[660,661] name[661,664] )[664,665] ;[665,666] }[671,672] comment[673,723|675,723|673,675]// return[729,735] name[736,741] .[741,742] name[742,750] ([750,751] num[751,753] )[753,754] ;[754,755] }[756,757] end=758
```

## parses: tree

```
Program[0,758] sourceType="module"
  body: FunctionDeclaration[0,757]
    id: Identifier[9,22] name="getElementKey"
    params[0]: Identifier[23,30] name="element"
    params[1]: Identifier[32,37] name="index"
    body: BlockStatement[39,757]
      body[0]: FunctionDeclaration[45,356]
        id: Identifier[54,60] name="escape"
        params: Identifier[61,64] name="key"
        body: BlockStatement[66,356]
          body[0]: VariableDeclaration[76,102] kind="var"
            declarations: VariableDeclarator[80,101]
              id: Identifier[80,91] name="escapeRegex"
              init: Literal[94,101] raw="/[=:]/g"
          body[1]: VariableDeclaration[111,189] kind="var"
            declarations: VariableDeclarator[115,188]
              id: Identifier[115,128] name="escaperLookup"
              init: ObjectExpression[131,188]
                properties[0]: Property[145,154] kind="init"
                  key: Literal[145,148] value="=" raw="\"=\""
                  value: Literal[150,154] value="=0" raw="\"=0\""
                properties[1]: Property[168,177] kind="init"
                  key: Literal[168,171] value=":" raw="\":\""
                  value: Literal[173,177] value="=2" raw="\"=2\""
          body[2]: VariableDeclaration[198,314] kind="var"
            declarations: VariableDeclarator[202,313]
              id: Identifier[202,215] name="escapedString"
              init: CallExpression[218,313]
                callee: MemberExpression[218,229]
                  object: Identifier[218,221] name="key"
                  property: Identifier[222,229] name="replace"
                arguments[0]: Identifier[230,241] name="escapeRegex"
                arguments[1]: FunctionExpression[243,312]
                  params: Identifier[253,258] name="match"
                  body: BlockStatement[260,312]
                    body: ReturnStatement[274,302]
                      argument: MemberExpression[281,301] computed
                        object: Identifier[281,294] name="escaperLookup"
                        property: Identifier[295,300] name="match"
          body[3]: ReturnStatement[323,350]
            argument: BinaryExpression[330,349] operator="+"
              left: Literal[330,333] value="$" raw="\"$\""
              right: Identifier[336,349] name="escapedString"
      body[1]: IfStatement[494,672]
        test: LogicalExpression[507,593] operator="&&"
          left: LogicalExpression[507,562] operator="&&"
            left: BinaryExpression[507,534] operator="==="
              left: UnaryExpression[507,521] prefix operator="typeof"
                argument: Identifier[514,521] name="element"
              right: Literal[526,534] value="object" raw="\"object\""
            right: BinaryExpression[546,562] operator="!=="
              left: Identifier[546,553] name="element"
              right: Literal[558,562] raw="null"
          right: BinaryExpression[574,593] operator="!="
            left: MemberExpression[574,585]
              object: Identifier[574,581] name="element"
              property: Identifier[582,585] name="key"
            right: Literal[589,593] raw="null"
        consequent: BlockStatement[600,672]
          body: ReturnStatement[634,666]
            argument: CallExpression[641,665]
              callee: Identifier[641,647] name="escape"
              arguments: BinaryExpression[648,664] operator="+"
                left: Literal[648,650] raw="\"\""
                right: MemberExpression[653,664]
                  object: Identifier[653,660] name="element"
                  property: Identifier[661,664] name="key"
      body[2]: ReturnStatement[729,755]
        argument: CallExpression[736,754]
          callee: MemberExpression[736,750]
            object: Identifier[736,741] name="index"
            property: Identifier[742,750] name="toString"
          arguments: Literal[751,753] value=36 raw="36"
```

## prints {"mode":"beautify"}: code

```
function getElementKey(element, index) {
  function escape(key) {
    var escapeRegex = /[=:]/g;
    var escaperLookup = {
      "=": "=0",
      ":": "=2",
    };
    var escapedString =
      key.replace(escapeRegex, function (match) {
        return escaperLookup[match];
      });
    return "$" + escapedString;
  }
  if (typeof element === "object" && element !== null && element.key != null) {
    return escape("" + element.key);
  }
  return index.toString(36);
}
```

## prints {"mode":"minify"}: code

```
function getElementKey(element,index){function escape(key){var escapeRegex=/[=:]/g;var escaperLookup={"=":"=0",":":"=2"};var escapedString=key.replace(escapeRegex,function(match){return escaperLookup[match]});return"$"+escapedString}if(typeof element==="object"&&element!==null&&element.key!=null){return escape(""+element.key)}return index.toString(36)}
```

## prints {"compress":{"defaults":true,"passes":10},"mangle":false,"mode":"minify"}: code

```
function getElementKey(element,index){return"object"==typeof element&&element&&element.key!=null?function(key){var escaperLookup={"=":"=0",":":"=2"};return"$"+key.replace(/[=:]/g,function(match){return escaperLookup[match]})}(""+element.key):index.toString(36)}
```

## prints {"mode":"copy"}: code

```
function getElementKey(element, index) {
    function escape(key) {
        var escapeRegex = /[=:]/g;
        var escaperLookup = {
            "=": "=0",
            ":": "=2",
        };
        var escapedString = key.replace(escapeRegex, function (match) {
            return escaperLookup[match];
        });
        return "$" + escapedString;
    }

    // Do some typechecking here since we call this blindly. We want to ensure
    // that we don't block potential future ES APIs.
    if (
        typeof element === "object" &&
        element !== null &&
        element.key != null
    ) {
        // Explicit key
        return escape("" + element.key);
    } // Implicit key determined by the index in the set

    return index.toString(36);
}

```
