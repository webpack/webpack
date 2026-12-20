## tokenizes: tokens

```
function[0,8] name[9,23] ([23,24] name[24,27] ,[27,28] name[29,32] ,[32,33] name[34,41] )[41,42] {[43,44] var[46,49] name[50,58] =[59,60] name[61,68] ,[68,69] name[72,93] =[94,95] name[96,104] .[104,105] name[105,120] ,[120,121] name[124,139] =[140,141] name[145,166] ==/!=/===/!==[167,170] void[171,175] num[176,177] ?[178,179] false[180,185] :[186,187] name[188,209] ,[209,210] name[213,228] =[229,230] name[231,239] .[239,240] name[240,263] ,[263,264] name[267,290] =[291,292] name[296,311] ==/!=/===/!==[312,315] void[316,320] num[321,322] ?[323,324] false[325,330] :[331,332] name[333,348] ;[348,349] this[351,355] .[355,356] name[356,359] =[360,361] name[362,365] ;[365,366] this[368,372] .[372,373] name[373,377] =[378,379] name[380,383] ;[383,384] this[386,390] .[390,391] name[391,406] =[407,408] name[409,424] ;[424,425] this[427,431] .[431,432] name[432,455] =[456,457] name[458,481] ;[481,482] }[483,484] var[485,488] name[489,495] =[496,497] new[498,501] name[502,516] ([516,517] string[517,520|518,519]="a" ,[520,521] num[522,523] ,[523,524] {[525,526] name[527,542] :[542,543] true[544,548] }[549,550] )[550,551] ;[551,552] name[553,560] .[560,561] name[561,564] ([564,565] name[565,571] .[571,572] name[572,587] ,[587,588] name[589,595] .[595,596] name[596,619] )[619,620] ;[620,621] end=622
```

## parses: tree

```
Program[0,622] sourceType="module"
  body[0]: FunctionDeclaration[0,484]
    id: Identifier[9,23] name="PlaylistLoader"
    params[0]: Identifier[24,27] name="src"
    params[1]: Identifier[29,32] name="vhs"
    params[2]: Identifier[34,41] name="options"
    body: BlockStatement[43,484]
      body[0]: VariableDeclaration[46,349] kind="var"
        declarations[0]: VariableDeclarator[50,68]
          id: Identifier[50,58] name="_options"
          init: Identifier[61,68] name="options"
        declarations[1]: VariableDeclarator[72,120]
          id: Identifier[72,93] name="withCredentialsOption"
          init: MemberExpression[96,120]
            object: Identifier[96,104] name="_options"
            property: Identifier[105,120] name="withCredentials"
        declarations[2]: VariableDeclarator[124,209]
          id: Identifier[124,139] name="withCredentials"
          init: ConditionalExpression[145,209]
            test: BinaryExpression[145,177] operator="==="
              left: Identifier[145,166] name="withCredentialsOption"
              right: UnaryExpression[171,177] prefix operator="void"
                argument: Literal[176,177] value=0 raw="0"
            consequent: Literal[180,185] value=false raw="false"
            alternate: Identifier[188,209] name="withCredentialsOption"
        declarations[3]: VariableDeclarator[213,263]
          id: Identifier[213,228] name="redirectsOption"
          init: MemberExpression[231,263]
            object: Identifier[231,239] name="_options"
            property: Identifier[240,263] name="handleManifestRedirects"
        declarations[4]: VariableDeclarator[267,348]
          id: Identifier[267,290] name="handleManifestRedirects"
          init: ConditionalExpression[296,348]
            test: BinaryExpression[296,322] operator="==="
              left: Identifier[296,311] name="redirectsOption"
              right: UnaryExpression[316,322] prefix operator="void"
                argument: Literal[321,322] value=0 raw="0"
            consequent: Literal[325,330] value=false raw="false"
            alternate: Identifier[333,348] name="redirectsOption"
      body[1]: ExpressionStatement[351,366]
        expression: AssignmentExpression[351,365] operator="="
          left: MemberExpression[351,359]
            object: ThisExpression[351,355]
            property: Identifier[356,359] name="src"
          right: Identifier[362,365] name="src"
      body[2]: ExpressionStatement[368,384]
        expression: AssignmentExpression[368,383] operator="="
          left: MemberExpression[368,377]
            object: ThisExpression[368,372]
            property: Identifier[373,377] name="vhs_"
          right: Identifier[380,383] name="vhs"
      body[3]: ExpressionStatement[386,425]
        expression: AssignmentExpression[386,424] operator="="
          left: MemberExpression[386,406]
            object: ThisExpression[386,390]
            property: Identifier[391,406] name="withCredentials"
          right: Identifier[409,424] name="withCredentials"
      body[4]: ExpressionStatement[427,482]
        expression: AssignmentExpression[427,481] operator="="
          left: MemberExpression[427,455]
            object: ThisExpression[427,431]
            property: Identifier[432,455] name="handleManifestRedirects"
          right: Identifier[458,481] name="handleManifestRedirects"
  body[1]: VariableDeclaration[485,552] kind="var"
    declarations: VariableDeclarator[489,551]
      id: Identifier[489,495] name="loader"
      init: NewExpression[498,551]
        callee: Identifier[502,516] name="PlaylistLoader"
        arguments[0]: Literal[517,520] value="a" raw="\"a\""
        arguments[1]: Literal[522,523] value=1 raw="1"
        arguments[2]: ObjectExpression[525,550]
          properties: Property[527,548] kind="init"
            key: Identifier[527,542] name="withCredentials"
            value: Literal[544,548] value=true raw="true"
  body[2]: ExpressionStatement[553,621]
    expression: CallExpression[553,620]
      callee: MemberExpression[553,564]
        object: Identifier[553,560] name="console"
        property: Identifier[561,564] name="log"
      arguments[0]: MemberExpression[565,587]
        object: Identifier[565,571] name="loader"
        property: Identifier[572,587] name="withCredentials"
      arguments[1]: MemberExpression[589,619]
        object: Identifier[589,595] name="loader"
        property: Identifier[596,619] name="handleManifestRedirects"
```

## prints {"mode":"beautify"}: code

```
function PlaylistLoader(src, vhs, options) {
  var _options = options,
  withCredentialsOption = _options.withCredentials,
  withCredentials =
    withCredentialsOption === void 0 ? false : withCredentialsOption,
  redirectsOption = _options.handleManifestRedirects,
  handleManifestRedirects =
    redirectsOption === void 0 ? false : redirectsOption;
  this.src = src;
  this.vhs_ = vhs;
  this.withCredentials = withCredentials;
  this.handleManifestRedirects = handleManifestRedirects;
}
var loader = new PlaylistLoader("a", 1, { withCredentials: true });
console.log(loader.withCredentials, loader.handleManifestRedirects);
```

## prints {"mode":"minify"}: code

```
function PlaylistLoader(src,vhs,options){var _options=options,withCredentialsOption=_options.withCredentials,withCredentials=withCredentialsOption===void 0?false:withCredentialsOption,redirectsOption=_options.handleManifestRedirects,handleManifestRedirects=redirectsOption===void 0?false:redirectsOption;this.src=src;this.vhs_=vhs;this.withCredentials=withCredentials;this.handleManifestRedirects=handleManifestRedirects}var loader=new PlaylistLoader("a",1,{withCredentials:true});console.log(loader.withCredentials,loader.handleManifestRedirects);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function PlaylistLoader(src,vhs,options){var withCredentialsOption=options.withCredentials,redirectsOption=options.handleManifestRedirects;this.src=src,this.vhs_=vhs,this.withCredentials=withCredentialsOption!==void 0&&withCredentialsOption,this.handleManifestRedirects=redirectsOption!==void 0&&redirectsOption}var loader=new PlaylistLoader("a",1,{withCredentials:!0});console.log(loader.withCredentials,loader.handleManifestRedirects);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function PlaylistLoader(src,vhs,options){var withCredentialsOption=options.withCredentials,redirectsOption=options.handleManifestRedirects;this.src=src,this.vhs_=vhs,this.withCredentials=withCredentialsOption!==void 0&&withCredentialsOption,this.handleManifestRedirects=redirectsOption!==void 0&&redirectsOption}var loader=new PlaylistLoader(`a`,1,{withCredentials:!0});console.log(loader.withCredentials,loader.handleManifestRedirects);
```

## prints {"mode":"copy"}: code

```
function PlaylistLoader(src, vhs, options) {
	var _options = options,
		withCredentialsOption = _options.withCredentials,
		withCredentials =
			withCredentialsOption === void 0 ? false : withCredentialsOption,
		redirectsOption = _options.handleManifestRedirects,
		handleManifestRedirects =
			redirectsOption === void 0 ? false : redirectsOption;
	this.src = src;
	this.vhs_ = vhs;
	this.withCredentials = withCredentials;
	this.handleManifestRedirects = handleManifestRedirects;
}
var loader = new PlaylistLoader("a", 1, { withCredentials: true });
console.log(loader.withCredentials, loader.handleManifestRedirects);

```
