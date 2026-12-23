## tokenizes: tokens

```
function[0,8] name[9,30] ([30,31] name[31,39] )[39,40] {[41,42] {[47,48] var[57,60] name[61,65] =[66,67] name[68,74] .[74,75] name[75,79] ([79,80] name[80,88] .[88,89] name[89,94] )[94,95] ;[95,96] for[106,109] ([110,111] var[111,114] name[115,116] =[117,118] num[119,120] ;[120,121] name[122,123] </>/<=/>=[124,125] name[126,130] .[130,131] name[131,137] ;[137,138] name[139,140] ++/--[140,142] )[142,143] {[144,145] var[158,161] name[162,165] =[166,167] name[168,172] [[172,173] name[173,174] ][174,175] ;[175,176] if[190,192] ([193,194] name[194,197] ==/!=/===/!==[198,201] string[202,212|203,211]="children" &&[213,215] name[216,219] ==/!=/===/!==[220,223] string[224,229|225,228]="key" )[229,230] {[231,232] name[249,280] ([280,281] name[281,289] )[289,290] ;[290,291] name[309,314] ([314,315] string[336,386|337,385]="Invalid prop `%s` supplied to `React.Fragment`. " +/-[387,388] string[413,471|414,470]="React.Fragment can only have `key` and `children` props." ,[471,472] name[493,496] )[513,514] ;[514,515] name[533,564] ([564,565] null[565,569] )[569,570] ;[570,571] break[588,593] ;[593,594] }[607,608] }[617,618] if[628,630] ([631,632] name[632,640] .[640,641] name[641,644] ==/!=/===/!==[645,648] null[649,653] )[653,654] {[655,656] name[669,700] ([700,701] name[701,709] )[709,710] ;[710,711] name[725,730] ([730,731] string[731,786|732,785]="Invalid attribute `ref` supplied to `React.Fragment`." )[786,787] ;[787,788] name[802,833] ([833,834] null[834,838] )[838,839] ;[839,840] }[849,850] }[855,856] }[857,858] end=859
```

## parses: tree

```
Program[0,859] sourceType="module"
  body: FunctionDeclaration[0,858]
    id: Identifier[9,30] name="validateFragmentProps"
    params: Identifier[31,39] name="fragment"
    body: BlockStatement[41,858]
      body: BlockStatement[47,856]
        body[0]: VariableDeclaration[57,96] kind="var"
          declarations: VariableDeclarator[61,95]
            id: Identifier[61,65] name="keys"
            init: CallExpression[68,95]
              callee: MemberExpression[68,79]
                object: Identifier[68,74] name="Object"
                property: Identifier[75,79] name="keys"
              arguments: MemberExpression[80,94]
                object: Identifier[80,88] name="fragment"
                property: Identifier[89,94] name="props"
        body[1]: ForStatement[106,618]
          init: VariableDeclaration[111,120] kind="var"
            declarations: VariableDeclarator[115,120]
              id: Identifier[115,116] name="i"
              init: Literal[119,120] value=0 raw="0"
          test: BinaryExpression[122,137] operator="<"
            left: Identifier[122,123] name="i"
            right: MemberExpression[126,137]
              object: Identifier[126,130] name="keys"
              property: Identifier[131,137] name="length"
          update: UpdateExpression[139,142] operator="++"
            argument: Identifier[139,140] name="i"
          body: BlockStatement[144,618]
            body[0]: VariableDeclaration[158,176] kind="var"
              declarations: VariableDeclarator[162,175]
                id: Identifier[162,165] name="key"
                init: MemberExpression[168,175] computed
                  object: Identifier[168,172] name="keys"
                  property: Identifier[173,174] name="i"
            body[1]: IfStatement[190,608]
              test: LogicalExpression[194,229] operator="&&"
                left: BinaryExpression[194,212] operator="!=="
                  left: Identifier[194,197] name="key"
                  right: Literal[202,212] value="children" raw="\"children\""
                right: BinaryExpression[216,229] operator="!=="
                  left: Identifier[216,219] name="key"
                  right: Literal[224,229] value="key" raw="\"key\""
              consequent: BlockStatement[231,608]
                body[0]: ExpressionStatement[249,291]
                  expression: CallExpression[249,290]
                    callee: Identifier[249,280] name="setCurrentlyValidatingElement$1"
                    arguments: Identifier[281,289] name="fragment"
                body[1]: ExpressionStatement[309,515]
                  expression: CallExpression[309,514]
                    callee: Identifier[309,314] name="error"
                    arguments[0]: BinaryExpression[336,471] operator="+"
                      left: Literal[336,386] value="Invalid prop `%s` supplied to `React.Fragment`. " raw="\"Invalid prop `%s` supplied to `React.Fragment`. \""
                      right: Literal[413,471] value="React.Fragment can only have `key` and `children` props." raw="\"React.Fragment can only have `key` and `children` props.\""
                    arguments[1]: Identifier[493,496] name="key"
                body[2]: ExpressionStatement[533,571]
                  expression: CallExpression[533,570]
                    callee: Identifier[533,564] name="setCurrentlyValidatingElement$1"
                    arguments: Literal[565,569] raw="null"
                body[3]: BreakStatement[588,594]
        body[2]: IfStatement[628,850]
          test: BinaryExpression[632,653] operator="!=="
            left: MemberExpression[632,644]
              object: Identifier[632,640] name="fragment"
              property: Identifier[641,644] name="ref"
            right: Literal[649,653] raw="null"
          consequent: BlockStatement[655,850]
            body[0]: ExpressionStatement[669,711]
              expression: CallExpression[669,710]
                callee: Identifier[669,700] name="setCurrentlyValidatingElement$1"
                arguments: Identifier[701,709] name="fragment"
            body[1]: ExpressionStatement[725,788]
              expression: CallExpression[725,787]
                callee: Identifier[725,730] name="error"
                arguments: Literal[731,786] value="Invalid attribute `ref` supplied to `React.Fragment`." raw="\"Invalid attribute `ref` supplied to `React.Fragment`.\""
            body[2]: ExpressionStatement[802,840]
              expression: CallExpression[802,839]
                callee: Identifier[802,833] name="setCurrentlyValidatingElement$1"
                arguments: Literal[834,838] raw="null"
```

## prints {"mode":"beautify"}: code

```
function validateFragmentProps(fragment) {
  {
    var keys = Object.keys(fragment.props);

    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];

      if (key !== "children" && key !== "key") {
        setCurrentlyValidatingElement$1(fragment);

        error(
          "Invalid prop `%s` supplied to `React.Fragment`. " +
            "React.Fragment can only have `key` and `children` props.",
          key
        );

        setCurrentlyValidatingElement$1(null);
        break;
      }
    }

    if (fragment.ref !== null) {
      setCurrentlyValidatingElement$1(fragment);

      error("Invalid attribute `ref` supplied to `React.Fragment`.");

      setCurrentlyValidatingElement$1(null);
    }
  }
}
```

## prints {"mode":"minify"}: code

```
function validateFragmentProps(fragment){{var keys=Object.keys(fragment.props);for(var i=0;i<keys.length;i++){var key=keys[i];if(key!=="children"&&key!=="key"){setCurrentlyValidatingElement$1(fragment);error("Invalid prop `%s` supplied to `React.Fragment`. "+"React.Fragment can only have `key` and `children` props.",key);setCurrentlyValidatingElement$1(null);break}}if(fragment.ref!==null){setCurrentlyValidatingElement$1(fragment);error("Invalid attribute `ref` supplied to `React.Fragment`.");setCurrentlyValidatingElement$1(null)}}}
```

## prints {"mode":"minify","compress":{"defaults":true,"passes":10},"mangle":false}: code

```
function validateFragmentProps(fragment){for(var keys=Object.keys(fragment.props),i=0;i<keys.length;i++){var key=keys[i];if("children"!==key&&"key"!==key){setCurrentlyValidatingElement$1(fragment),error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.",key),setCurrentlyValidatingElement$1(null);break}}if(fragment.ref!==null)setCurrentlyValidatingElement$1(fragment),error("Invalid attribute `ref` supplied to `React.Fragment`."),setCurrentlyValidatingElement$1(null)}
```

## prints {"mode":"minify","compress":{"comparisons":false},"mangle":false}: code

```
function validateFragmentProps(fragment){for(var keys=Object.keys(fragment.props),i=0;i<keys.length;i++){var key=keys[i];if(key!=="children"&&key!=="key"){setCurrentlyValidatingElement$1(fragment),error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.",key),setCurrentlyValidatingElement$1(null);break}}if(fragment.ref!==null)setCurrentlyValidatingElement$1(fragment),error("Invalid attribute `ref` supplied to `React.Fragment`."),setCurrentlyValidatingElement$1(null)}
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false}: code

```
function validateFragmentProps(fragment){for(var keys=Object.keys(fragment.props),i=0;i<keys.length;i++){var key=keys[i];if(key!=="children"&&key!=="key"){setCurrentlyValidatingElement$1(fragment);error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.",key);setCurrentlyValidatingElement$1(null);break}}if(fragment.ref!==null)setCurrentlyValidatingElement$1(fragment),error("Invalid attribute `ref` supplied to `React.Fragment`."),setCurrentlyValidatingElement$1(null)}
```

## prints {"mode":"copy"}: code

```
function validateFragmentProps(fragment) {
    {
        var keys = Object.keys(fragment.props);

        for (var i = 0; i < keys.length; i++) {
            var key = keys[i];

            if (key !== "children" && key !== "key") {
                setCurrentlyValidatingElement$1(fragment);

                error(
                    "Invalid prop `%s` supplied to `React.Fragment`. " +
                        "React.Fragment can only have `key` and `children` props.",
                    key
                );

                setCurrentlyValidatingElement$1(null);
                break;
            }
        }

        if (fragment.ref !== null) {
            setCurrentlyValidatingElement$1(fragment);

            error("Invalid attribute `ref` supplied to `React.Fragment`.");

            setCurrentlyValidatingElement$1(null);
        }
    }
}

```
