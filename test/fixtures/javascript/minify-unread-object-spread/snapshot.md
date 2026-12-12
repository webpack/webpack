## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,24] =[25,26] {[27,28] name[30,33] name[34,35] ([35,36] )[36,37] {[38,39] name[42,45] .[45,46] name[46,50] ([50,51] string[51,54|52,53]="a" )[54,55] ;[55,56] return[59,65] num[66,67] ;[67,68] }[70,71] }[72,73] ;[73,74] function[75,83] name[84,88] ([88,89] name[89,94] )[94,95] {[96,97] name[99,102] .[102,103] name[103,107] ([107,108] name[108,113] )[113,114] ;[114,115] return[117,123] name[124,129] ;[129,130] }[131,132] function[133,141] name[142,148] ([148,149] name[149,154] )[154,155] {[156,157] ([159,160] {[160,161] name[162,163] :[163,164] num[165,168] ,[168,169] name[170,175] ,[175,176] ...[177,180] name[180,185] ,[185,186] name[187,188] :[188,189] num[190,193] }[194,195] )[195,196] ;[196,197] ([199,200] {[200,201] name[202,207] :[207,208] name[209,213] ([213,214] string[214,221|215,220]="first" )[221,222] ,[222,223] ...[224,227] name[227,232] ,[232,233] name[234,238] :[238,239] name[240,244] ([244,245] string[245,251|246,250]="last" )[251,252] }[253,254] )[254,255] ;[255,256] }[257,258] name[259,265] ([265,266] name[266,272] )[272,273] ;[273,274] name[275,282] .[282,283] name[283,286] ([286,287] name[287,290] .[290,291] name[291,295] ([295,296] )[296,297] )[297,298] ;[298,299] end=300
```

## parses: tree

```
Program[0,300] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,74] kind="var"
    declarations: VariableDeclarator[18,73]
      id: Identifier[18,24] name="source"
      init: ObjectExpression[27,73]
        properties: Property[30,71] kind="get"
          key: Identifier[34,35] name="a"
          value: FunctionExpression[35,71]
            body: BlockStatement[38,71]
              body[0]: ExpressionStatement[42,56]
                expression: CallExpression[42,55]
                  callee: MemberExpression[42,50]
                    object: Identifier[42,45] name="log"
                    property: Identifier[46,50] name="push"
                  arguments: Literal[51,54] value="a" raw="\"a\""
              body[1]: ReturnStatement[59,68]
                argument: Literal[66,67] value=1 raw="1"
  body[2]: FunctionDeclaration[75,132]
    id: Identifier[84,88] name="note"
    params: Identifier[89,94] name="value"
    body: BlockStatement[96,132]
      body[0]: ExpressionStatement[99,115]
        expression: CallExpression[99,114]
          callee: MemberExpression[99,107]
            object: Identifier[99,102] name="log"
            property: Identifier[103,107] name="push"
          arguments: Identifier[108,113] name="value"
      body[1]: ReturnStatement[117,130]
        argument: Identifier[124,129] name="value"
  body[3]: FunctionDeclaration[133,258]
    id: Identifier[142,148] name="unread"
    params: Identifier[149,154] name="bound"
    body: BlockStatement[156,258]
      body[0]: ExpressionStatement[159,197]
        expression: ObjectExpression[160,195]
          properties[0]: Property[162,168] kind="init"
            key: Identifier[162,163] name="x"
            value: Literal[165,168] value=123 raw="123"
          properties[1]: Property[170,175] shorthand kind="init"
            key: Identifier[170,175] name="bound"
            value: Identifier[170,175] name="bound"
          properties[2]: SpreadElement[177,185]
            argument: Identifier[180,185] name="bound"
          properties[3]: Property[187,193] kind="init"
            key: Identifier[187,188] name="y"
            value: Literal[190,193] value=234 raw="234"
      body[1]: ExpressionStatement[199,256]
        expression: ObjectExpression[200,254]
          properties[0]: Property[202,222] kind="init"
            key: Identifier[202,207] name="first"
            value: CallExpression[209,222]
              callee: Identifier[209,213] name="note"
              arguments: Literal[214,221] value="first" raw="\"first\""
          properties[1]: SpreadElement[224,232]
            argument: Identifier[227,232] name="bound"
          properties[2]: Property[234,252] kind="init"
            key: Identifier[234,238] name="last"
            value: CallExpression[240,252]
              callee: Identifier[240,244] name="note"
              arguments: Literal[245,251] value="last" raw="\"last\""
  body[4]: ExpressionStatement[259,274]
    expression: CallExpression[259,273]
      callee: Identifier[259,265] name="unread"
      arguments: Identifier[266,272] name="source"
  body[5]: ExpressionStatement[275,299]
    expression: CallExpression[275,298]
      callee: MemberExpression[275,286]
        object: Identifier[275,282] name="console"
        property: Identifier[283,286] name="log"
      arguments: CallExpression[287,297]
        callee: MemberExpression[287,295]
          object: Identifier[287,290] name="log"
          property: Identifier[291,295] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var source =
  {
    get a() {
      log.push("a");
      return 1;
    }
  };
function note(value) {
  log.push(value);
  return value;
}
function unread(bound) {
  ({ x: 123, bound: bound, ...bound, y: 234 });
  ({ first: note("first"), ...bound, last: note("last") });
}
unread(source);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];var source={get a(){log.push("a");return 1}};function note(value){log.push(value);return value}function unread(bound){({x:123,bound:bound,...bound,y:234});({first:note("first"),...bound,last:note("last")})}unread(source);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],source={get a(){return log.push("a"),1}};function note(value){return log.push(value),value}function unread(bound){({...bound});note("first"),{...bound},note("last")}unread(source),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
var source = {
	get a() {
		log.push("a");
		return 1;
	}
};
function note(value) {
	log.push(value);
	return value;
}
function unread(bound) {
	({ x: 123, bound, ...bound, y: 234 });
	({ first: note("first"), ...bound, last: note("last") });
}
unread(source);
console.log(log.join());

```
