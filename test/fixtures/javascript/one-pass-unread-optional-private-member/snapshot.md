## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[11,13|12,13]="x" =[14,15] num[16,17] ;[17,18] name[20,26] name[27,28] ([28,29] name[29,33] )[33,34] {[35,36] name[39,43] ([43,44] )[44,45] ?.[45,47] privateId[47,49|48,49]="x" ;[49,50] name[53,60] .[60,61] name[61,64] ([64,65] string[65,71|66,70]="read" )[71,72] ;[72,73] }[75,76] }[77,78] try[79,82] {[83,84] name[86,87] .[87,88] name[88,89] ([89,90] ([90,91] )[91,92] =>[93,95] ([96,97] {[97,98] }[98,99] )[99,100] )[100,101] ;[101,102] }[103,104] catch[105,110] ([111,112] name[112,113] )[113,114] {[115,116] name[118,125] .[125,126] name[126,129] ([129,130] name[130,131] .[131,132] name[132,136] )[136,137] ;[137,138] }[139,140] end=141
```

## parses: tree

```
Program[0,141] sourceType="module"
  body[0]: ClassDeclaration[0,78]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,78]
      body[0]: PropertyDefinition[11,18]
        key: PrivateIdentifier[11,13] name="x"
        value: Literal[16,17] value=1 raw="1"
      body[1]: MethodDefinition[20,76] static kind="method"
        key: Identifier[27,28] name="t"
        value: FunctionExpression[28,76]
          params: Identifier[29,33] name="make"
          body: BlockStatement[35,76]
            body[0]: ExpressionStatement[39,50]
              expression: ChainExpression[39,49]
                expression: MemberExpression[39,49] optional
                  object: CallExpression[39,45]
                    callee: Identifier[39,43] name="make"
                  property: PrivateIdentifier[47,49] name="x"
            body[1]: ExpressionStatement[53,73]
              expression: CallExpression[53,72]
                callee: MemberExpression[53,64]
                  object: Identifier[53,60] name="console"
                  property: Identifier[61,64] name="log"
                arguments: Literal[65,71] value="read" raw="\"read\""
  body[1]: TryStatement[79,140]
    block: BlockStatement[83,104]
      body: ExpressionStatement[86,102]
        expression: CallExpression[86,101]
          callee: MemberExpression[86,89]
            object: Identifier[86,87] name="A"
            property: Identifier[88,89] name="t"
          arguments: ArrowFunctionExpression[90,100] expression
            body: ObjectExpression[97,99]
    handler: CatchClause[105,140]
      param: Identifier[112,113] name="e"
      body: BlockStatement[115,140]
        body: ExpressionStatement[118,138]
          expression: CallExpression[118,137]
            callee: MemberExpression[118,129]
              object: Identifier[118,125] name="console"
              property: Identifier[126,129] name="log"
            arguments: MemberExpression[130,136]
              object: Identifier[130,131] name="e"
              property: Identifier[132,136] name="name"
```

## prints {"mode":"beautify"}: code

```
class A {
  #x=1;
  static t(make) {
    make()?.#x;
    console.log("read");
  }
}
try {
  A.t(() => ({}));
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
class A{#x=1;static t(make){make()?.#x;console.log("read")}}try{A.t(()=>({}))}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
class A{#x=1;static t(make){make()?.#x,console.log("read")}}try{A.t(()=>({}))}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
class A {
	#x = 1;
	static t(make) {
		make()?.#x;
		console.log("read");
	}
}
try {
	A.t(() => ({}));
} catch (e) {
	console.log(e.name);
}

```
