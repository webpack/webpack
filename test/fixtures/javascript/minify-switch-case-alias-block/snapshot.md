## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,20] )[20,21] {[22,23] switch[25,31] ([32,33] name[33,37] .[37,38] name[38,42] )[42,43] {[44,45] case[48,52] num[53,54] :[54,55] return[59,65] name[66,72] ([72,73] name[73,77] .[77,78] name[78,83] )[83,84] ;[84,85] case[88,92] num[93,94] :[94,95] {[96,97] var[101,104] name[105,109] =[110,111] name[112,116] ;[116,117] var[121,124] name[125,132] =[133,134] name[135,139] .[139,140] name[140,147] ;[147,148] var[152,155] name[156,160] =[161,162] name[163,167] .[167,168] name[168,172] ;[172,173] try[177,180] {[181,182] return[187,193] name[194,200] ([200,201] name[201,205] ([205,206] name[206,213] )[213,214] )[214,215] ;[215,216] }[220,221] catch[222,227] ([228,229] name[229,234] )[234,235] {[236,237] return[242,248] null[249,253] ;[253,254] }[258,259] }[262,263] }[265,266] return[268,274] name[275,279] .[279,280] name[280,284] ||[285,287] null[288,292] ;[292,293] }[294,295] name[296,303] .[303,304] name[304,307] ([307,308] name[308,314] ([314,315] {[315,316] name[317,321] :[321,322] num[323,324] ,[324,325] name[326,333] :[333,334] {[335,336] name[337,341] :[341,342] string[343,350|344,349]="inner" }[351,352] ,[352,353] name[354,358] :[358,359] ([360,361] name[361,366] )[366,367] =>[368,370] name[371,376] }[377,378] )[378,379] )[379,380] ;[380,381] name[382,389] .[389,390] name[390,393] ([393,394] name[394,400] ([400,401] {[401,402] name[403,407] :[407,408] num[409,410] ,[410,411] name[412,417] :[417,418] {[419,420] name[421,425] :[425,426] string[427,436|428,435]="wrapped" }[437,438] }[439,440] )[440,441] )[441,442] ;[442,443] end=444
```

## parses: tree

```
Program[0,444] sourceType="module"
  body[0]: FunctionDeclaration[0,295]
    id: Identifier[9,15] name="nameOf"
    params: Identifier[16,20] name="type"
    body: BlockStatement[22,295]
      body[0]: SwitchStatement[25,266]
        discriminant: MemberExpression[33,42]
          object: Identifier[33,37] name="type"
          property: Identifier[38,42] name="kind"
        cases[0]: SwitchCase[48,85]
          test: Literal[53,54] value=1 raw="1"
          consequent: ReturnStatement[59,85]
            argument: CallExpression[66,84]
              callee: Identifier[66,72] name="nameOf"
              arguments: MemberExpression[73,83]
                object: Identifier[73,77] name="type"
                property: Identifier[78,83] name="inner"
        cases[1]: SwitchCase[88,263]
          test: Literal[93,94] value=2 raw="2"
          consequent: BlockStatement[96,263]
            body[0]: VariableDeclaration[101,117] kind="var"
              declarations: VariableDeclarator[105,116]
                id: Identifier[105,109] name="lazy"
                init: Identifier[112,116] name="type"
            body[1]: VariableDeclaration[121,148] kind="var"
              declarations: VariableDeclarator[125,147]
                id: Identifier[125,132] name="payload"
                init: MemberExpression[135,147]
                  object: Identifier[135,139] name="lazy"
                  property: Identifier[140,147] name="payload"
            body[2]: VariableDeclaration[152,173] kind="var"
              declarations: VariableDeclarator[156,172]
                id: Identifier[156,160] name="init"
                init: MemberExpression[163,172]
                  object: Identifier[163,167] name="lazy"
                  property: Identifier[168,172] name="init"
            body[3]: TryStatement[177,259]
              block: BlockStatement[181,221]
                body: ReturnStatement[187,216]
                  argument: CallExpression[194,215]
                    callee: Identifier[194,200] name="nameOf"
                    arguments: CallExpression[201,214]
                      callee: Identifier[201,205] name="init"
                      arguments: Identifier[206,213] name="payload"
              handler: CatchClause[222,259]
                param: Identifier[229,234] name="error"
                body: BlockStatement[236,259]
                  body: ReturnStatement[242,254]
                    argument: Literal[249,253] raw="null"
      body[1]: ReturnStatement[268,293]
        argument: LogicalExpression[275,292] operator="||"
          left: MemberExpression[275,284]
            object: Identifier[275,279] name="type"
            property: Identifier[280,284] name="name"
          right: Literal[288,292] raw="null"
  body[1]: ExpressionStatement[296,381]
    expression: CallExpression[296,380]
      callee: MemberExpression[296,307]
        object: Identifier[296,303] name="console"
        property: Identifier[304,307] name="log"
      arguments: CallExpression[308,379]
        callee: Identifier[308,314] name="nameOf"
        arguments: ObjectExpression[315,378]
          properties[0]: Property[317,324] kind="init"
            key: Identifier[317,321] name="kind"
            value: Literal[323,324] value=2 raw="2"
          properties[1]: Property[326,352] kind="init"
            key: Identifier[326,333] name="payload"
            value: ObjectExpression[335,352]
              properties: Property[337,350] kind="init"
                key: Identifier[337,341] name="name"
                value: Literal[343,350] value="inner" raw="\"inner\""
          properties[2]: Property[354,376] kind="init"
            key: Identifier[354,358] name="init"
            value: ArrowFunctionExpression[360,376] expression
              params: Identifier[361,366] name="value"
              body: Identifier[371,376] name="value"
  body[2]: ExpressionStatement[382,443]
    expression: CallExpression[382,442]
      callee: MemberExpression[382,393]
        object: Identifier[382,389] name="console"
        property: Identifier[390,393] name="log"
      arguments: CallExpression[394,441]
        callee: Identifier[394,400] name="nameOf"
        arguments: ObjectExpression[401,440]
          properties[0]: Property[403,410] kind="init"
            key: Identifier[403,407] name="kind"
            value: Literal[409,410] value=1 raw="1"
          properties[1]: Property[412,438] kind="init"
            key: Identifier[412,417] name="inner"
            value: ObjectExpression[419,438]
              properties: Property[421,436] kind="init"
                key: Identifier[421,425] name="name"
                value: Literal[427,436] value="wrapped" raw="\"wrapped\""
```

## prints {"mode":"beautify"}: code

```
function nameOf(type) {
  switch (type.kind) {
    case 1:
    return nameOf(type.inner);
    case 2:
    {
      var lazy = type;
      var payload = lazy.payload;
      var init = lazy.init;
      try {
        return nameOf(init(payload));
      } catch (error) {
        return null;
      }
    }
  }
  return type.name || null;
}
console.log(
  nameOf({ kind: 2, payload: { name: "inner" }, init: (value) => value })
);
console.log(nameOf({ kind: 1, inner: { name: "wrapped" } }));
```

## prints {"mode":"minify"}: code

```
function nameOf(type){switch(type.kind){case 1:return nameOf(type.inner);case 2:{var lazy=type;var payload=lazy.payload;var init=lazy.init;try{return nameOf(init(payload))}catch(error){return null}}}return type.name||null}console.log(nameOf({kind:2,payload:{name:"inner"},init:value=>value}));console.log(nameOf({kind:1,inner:{name:"wrapped"}}));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function nameOf(type){switch(type.kind){case 1:return nameOf(type.inner);case 2:var payload=type.payload,init=type.init;try{return nameOf(init(payload))}catch{return null}}return type.name||null}console.log(nameOf({kind:2,payload:{name:`inner`},init:value=>value})),console.log(nameOf({kind:1,inner:{name:`wrapped`}}));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
function nameOf(n){switch(n.kind){case 1:return nameOf(n.inner);case 2:var e=n.payload,a=n.init;try{return nameOf(a(e))}catch{return null}}return n.name||null}console.log(nameOf({kind:2,payload:{name:`inner`},init:n=>n})),console.log(nameOf({kind:1,inner:{name:`wrapped`}}));
```

## prints {"mode":"copy"}: code

```
function nameOf(type) {
	switch (type.kind) {
		case 1:
			return nameOf(type.inner);
		case 2: {
			var lazy = type;
			var payload = lazy.payload;
			var init = lazy.init;
			try {
				return nameOf(init(payload));
			} catch (error) {
				return null;
			}
		}
	}
	return type.name || null;
}
console.log(nameOf({ kind: 2, payload: { name: "inner" }, init: (value) => value }));
console.log(nameOf({ kind: 1, inner: { name: "wrapped" } }));

```
