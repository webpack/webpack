## tokenizes: tokens

```
var[0,3] name[4,11] =[12,13] regexp[14,19|15,17|18,19]=/a+/g ;[19,20] var[21,24] name[25,31] =[32,33] new[34,37] name[38,44] ([44,45] name[45,52] ,[52,53] string[54,57|55,56]="i" )[57,58] ;[58,59] var[60,63] name[64,68] =[69,70] new[71,74] name[75,81] ([81,82] name[82,89] )[89,90] ;[90,91] var[92,95] name[96,104] =[105,106] new[107,110] name[111,117] ([117,118] string[118,121|119,120]="^" +/-[122,123] name[124,131] .[131,132] name[132,138] +/-[139,140] string[141,144|142,143]="$" ,[144,145] string[146,149|147,148]="i" )[149,150] ;[150,151] var[152,155] name[156,166] =[167,168] new[169,172] name[173,179] ([179,180] name[180,187] ,[187,188] string[189,191|190,190]="" )[191,192] ;[192,193] name[194,201] .[201,202] name[202,205] ([205,206] name[208,214] ==/!=/===/!==[215,218] name[219,226] ,[226,227] name[229,233] ==/!=/===/!==[234,237] name[238,245] ,[245,246] name[248,254] .[254,255] name[255,260] ,[260,261] name[263,271] .[271,272] name[272,276] ([276,277] string[277,281|278,280]="AA" )[281,282] ,[282,283] name[285,295] ==/!=/===/!==[296,299] name[300,307] ,[307,308] name[310,320] .[320,321] name[321,326] )[327,328] ;[328,329] end=330
```

## parses: tree

```
Program[0,330] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="var"
    declarations: VariableDeclarator[4,19]
      id: Identifier[4,11] name="pattern"
      init: Literal[14,19] raw="/a+/g"
  body[1]: VariableDeclaration[21,59] kind="var"
    declarations: VariableDeclarator[25,58]
      id: Identifier[25,31] name="copied"
      init: NewExpression[34,58]
        callee: Identifier[38,44] name="RegExp"
        arguments[0]: Identifier[45,52] name="pattern"
        arguments[1]: Literal[54,57] value="i" raw="\"i\""
  body[2]: VariableDeclaration[60,91] kind="var"
    declarations: VariableDeclarator[64,90]
      id: Identifier[64,68] name="same"
      init: NewExpression[71,90]
        callee: Identifier[75,81] name="RegExp"
        arguments: Identifier[82,89] name="pattern"
  body[3]: VariableDeclaration[92,151] kind="var"
    declarations: VariableDeclarator[96,150]
      id: Identifier[96,104] name="fromText"
      init: NewExpression[107,150]
        callee: Identifier[111,117] name="RegExp"
        arguments[0]: BinaryExpression[118,144] operator="+"
          left: BinaryExpression[118,138] operator="+"
            left: Literal[118,121] value="^" raw="\"^\""
            right: MemberExpression[124,138]
              object: Identifier[124,131] name="pattern"
              property: Identifier[132,138] name="source"
          right: Literal[141,144] value="$" raw="\"$\""
        arguments[1]: Literal[146,149] value="i" raw="\"i\""
  body[4]: VariableDeclaration[152,193] kind="var"
    declarations: VariableDeclarator[156,192]
      id: Identifier[156,166] name="emptyFlags"
      init: NewExpression[169,192]
        callee: Identifier[173,179] name="RegExp"
        arguments[0]: Identifier[180,187] name="pattern"
        arguments[1]: Literal[189,191] raw="\"\""
  body[5]: ExpressionStatement[194,329]
    expression: CallExpression[194,328]
      callee: MemberExpression[194,205]
        object: Identifier[194,201] name="console"
        property: Identifier[202,205] name="log"
      arguments[0]: BinaryExpression[208,226] operator="!=="
        left: Identifier[208,214] name="copied"
        right: Identifier[219,226] name="pattern"
      arguments[1]: BinaryExpression[229,245] operator="!=="
        left: Identifier[229,233] name="same"
        right: Identifier[238,245] name="pattern"
      arguments[2]: MemberExpression[248,260]
        object: Identifier[248,254] name="copied"
        property: Identifier[255,260] name="flags"
      arguments[3]: CallExpression[263,282]
        callee: MemberExpression[263,276]
          object: Identifier[263,271] name="fromText"
          property: Identifier[272,276] name="test"
        arguments: Literal[277,281] value="AA" raw="\"AA\""
      arguments[4]: BinaryExpression[285,307] operator="!=="
        left: Identifier[285,295] name="emptyFlags"
        right: Identifier[300,307] name="pattern"
      arguments[5]: MemberExpression[310,326]
        object: Identifier[310,320] name="emptyFlags"
        property: Identifier[321,326] name="flags"
```

## prints {"mode":"beautify"}: code

```
var pattern = /a+/g;
var copied = new RegExp(pattern, "i");
var same = new RegExp(pattern);
var fromText = new RegExp("^" + pattern.source + "$", "i");
var emptyFlags = new RegExp(pattern, "");
console.log(
  copied !== pattern,
  same !== pattern,
  copied.flags,
  fromText.test("AA"),
  emptyFlags !== pattern,
  emptyFlags.flags
);
```

## prints {"mode":"minify"}: code

```
var pattern=/a+/g;var copied=new RegExp(pattern,"i");var same=new RegExp(pattern);var fromText=new RegExp("^"+pattern.source+"$","i");var emptyFlags=new RegExp(pattern,"");console.log(copied!==pattern,same!==pattern,copied.flags,fromText.test("AA"),emptyFlags!==pattern,emptyFlags.flags);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var pattern=/a+/g,copied=RegExp(pattern,"i"),same=new RegExp(pattern),fromText=RegExp("^"+pattern.source+"$","i"),emptyFlags=RegExp(pattern,"");console.log(copied!==pattern,same!==pattern,copied.flags,fromText.test("AA"),emptyFlags!==pattern,emptyFlags.flags);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var pattern=/a+/g,copied=RegExp(pattern,`i`),same=new RegExp(pattern),fromText=RegExp(`^`+pattern.source+`$`,`i`),emptyFlags=RegExp(pattern,``);console.log(copied!==pattern,same!==pattern,copied.flags,fromText.test(`AA`),emptyFlags!==pattern,emptyFlags.flags);
```

## prints {"mode":"copy"}: code

```
var pattern = /a+/g;
var copied = new RegExp(pattern, "i");
var same = new RegExp(pattern);
var fromText = new RegExp("^" + pattern.source + "$", "i");
var emptyFlags = new RegExp(pattern, "");
console.log(
	copied !== pattern,
	same !== pattern,
	copied.flags,
	fromText.test("AA"),
	emptyFlags !== pattern,
	emptyFlags.flags
);

```
