## blanks: code

```
class Parser {
	;             
	;                          
	constructor(input         ) {}
	;                            
	;                            
	parse(value         )         {
		return 0;
	}
	;                
	"quoted"() {}
	;                                     
	[Symbol.iterator]() {
		return [][Symbol.iterator]();
	}
}

```

## tokenizes: tokens

```
class[0,5] name[6,12] {[13,14] ;[16,17] ;[32,33] name[61,72] ([72,73] name[73,78] )[87,88] {[89,90] }[90,91] ;[93,94] ;[124,125] name[155,160] ([160,161] name[161,166] )[175,176] {[185,186] return[189,195] num[196,197] ;[197,198] }[200,201] ;[203,204] string[222,230|223,229]="quoted" ([230,231] )[231,232] {[233,234] }[234,235] ;[237,238] [[277,278] name[278,284] .[284,285] name[285,293] ][293,294] ([294,295] )[295,296] {[297,298] return[301,307] [[308,309] ][309,310] [[310,311] name[311,317] .[317,318] name[318,326] ][326,327] ([327,328] )[328,329] ;[329,330] }[332,333] }[334,335] end=336
```

## parses: tree

```
Program[0,336] sourceType="module"
  body: ClassDeclaration[0,335]
    id: Identifier[6,12] name="Parser"
    body: ClassBody[13,335]
      body[0]: MethodDefinition[61,91] kind="constructor"
        key: Identifier[61,72] name="constructor"
        value: FunctionExpression[72,91]
          params: Identifier[73,78] name="input"
          body: BlockStatement[89,91]
      body[1]: MethodDefinition[155,201] kind="method"
        key: Identifier[155,160] name="parse"
        value: FunctionExpression[160,201]
          params: Identifier[161,166] name="value"
          body: BlockStatement[185,201]
            body: ReturnStatement[189,198]
              argument: Literal[196,197] value=0 raw="0"
      body[2]: MethodDefinition[222,235] kind="method"
        key: Literal[222,230] value="quoted" raw="\"quoted\""
        value: FunctionExpression[230,235]
          body: BlockStatement[233,235]
      body[3]: MethodDefinition[277,333] computed kind="method"
        key: MemberExpression[278,293]
          object: Identifier[278,284] name="Symbol"
          property: Identifier[285,293] name="iterator"
        value: FunctionExpression[294,333]
          body: BlockStatement[297,333]
            body: ReturnStatement[301,330]
              argument: CallExpression[308,329]
                callee: MemberExpression[308,327] computed
                  object: ArrayExpression[308,310]
                  property: MemberExpression[311,326]
                    object: Identifier[311,317] name="Symbol"
                    property: Identifier[318,326] name="iterator"
```

## prints {"mode":"beautify"}: code

```
class Parser {
  constructor(input) {}
  parse(value) {
    return 0;
  }
  quoted() {}
  [Symbol.iterator]() {
    return [][Symbol.iterator]();
  }
}
```

## prints {"mode":"minify"}: code

```
class Parser{constructor(input){}parse(value){return 0}quoted(){}[Symbol.iterator](){return[][Symbol.iterator]()}}
```

## prints {"mode":"copy"}: code

```
class Parser {
	;             
	;                          
	constructor(input         ) {}
	;                            
	;                            
	parse(value         )         {
		return 0;
	}
	;                
	"quoted"() {}
	;                                     
	[Symbol.iterator]() {
		return [][Symbol.iterator]();
	}
}

```
