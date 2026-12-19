## tokenizes: tokens

```
comment[0,80|2,80|0,2]// comment[81,159|83,159|81,83]// export[160,166] function[167,175] name[176,177] ([177,178] name[178,183] )[183,184] {[185,186] const[188,193] name[194,195] =[196,197] {[198,199] }[199,200] ;[200,201] const[203,208] name[209,210] =[211,212] ([213,214] name[214,215] )[215,216] =>[217,219] {[220,221] if[224,226] ([227,228] name[228,229] ==/!=/===/!==[230,233] string[234,240|235,239]="gray" )[240,241] return[242,248] false[249,254] ;[254,255] if[258,260] ([261,262] !/~[262,263] name[263,264] ||[265,267] name[268,274] .[274,275] name[275,279] ([279,280] name[280,281] )[281,282] .[282,283] name[283,289] ==/!=/===/!==[290,293] num[294,295] )[295,296] return[297,303] true[304,308] ;[308,309] return[312,318] name[319,320] in[321,323] name[324,325] ;[325,326] }[328,329] ;[329,330] return[332,338] [[339,340] name[343,344] ([344,345] string[345,348|346,347]="x" )[348,349] ,[349,350] name[353,354] ([354,355] string[355,361|356,360]="gray" )[361,362] ,[362,363] name[366,371] ([371,372] ([372,373] name[373,374] )[374,375] =>[376,378] {[379,380] if[384,386] ([387,388] name[388,389] )[389,390] return[391,397] num[398,399] ;[399,400] if[404,406] ([407,408] !/~[408,409] name[409,410] ||[411,413] name[414,420] .[420,421] name[421,425] ([425,426] name[426,427] )[427,428] .[428,429] name[429,435] )[435,436] return[437,443] num[444,445] ;[445,446] return[450,456] num[457,458] ;[458,459] }[462,463] )[463,464] ][466,467] ;[467,468] }[469,470] end=471
```

## parses: tree

```
Program[0,471] sourceType="module"
  body: ExportNamedDeclaration[160,470]
    declaration: FunctionDeclaration[167,470]
      id: Identifier[176,177] name="a"
      params: Identifier[178,183] name="count"
      body: BlockStatement[185,470]
        body[0]: VariableDeclaration[188,201] kind="const"
          declarations: VariableDeclarator[194,200]
            id: Identifier[194,195] name="o"
            init: ObjectExpression[198,200]
        body[1]: VariableDeclaration[203,330] kind="const"
          declarations: VariableDeclarator[209,329]
            id: Identifier[209,210] name="f"
            init: ArrowFunctionExpression[213,329]
              params: Identifier[214,215] name="n"
              body: BlockStatement[220,329]
                body[0]: IfStatement[224,255]
                  test: BinaryExpression[228,240] operator="==="
                    left: Identifier[228,229] name="n"
                    right: Literal[234,240] value="gray" raw="\"gray\""
                  consequent: ReturnStatement[242,255]
                    argument: Literal[249,254] value=false raw="false"
                body[1]: IfStatement[258,309]
                  test: LogicalExpression[262,295] operator="||"
                    left: UnaryExpression[262,264] prefix operator="!"
                      argument: Identifier[263,264] name="o"
                    right: BinaryExpression[268,295] operator="==="
                      left: MemberExpression[268,289]
                        object: CallExpression[268,282]
                          callee: MemberExpression[268,279]
                            object: Identifier[268,274] name="Object"
                            property: Identifier[275,279] name="keys"
                          arguments: Identifier[280,281] name="o"
                        property: Identifier[283,289] name="length"
                      right: Literal[294,295] value=0 raw="0"
                  consequent: ReturnStatement[297,309]
                    argument: Literal[304,308] value=true raw="true"
                body[2]: ReturnStatement[312,326]
                  argument: BinaryExpression[319,325] operator="in"
                    left: Identifier[319,320] name="n"
                    right: Identifier[324,325] name="o"
        body[2]: ReturnStatement[332,468]
          argument: ArrayExpression[339,467]
            elements[0]: CallExpression[343,349]
              callee: Identifier[343,344] name="f"
              arguments: Literal[345,348] value="x" raw="\"x\""
            elements[1]: CallExpression[353,362]
              callee: Identifier[353,354] name="f"
              arguments: Literal[355,361] value="gray" raw="\"gray\""
            elements[2]: CallExpression[366,464]
              callee: Identifier[366,371] name="count"
              arguments: ArrowFunctionExpression[372,463]
                params: Identifier[373,374] name="n"
                body: BlockStatement[379,463]
                  body[0]: IfStatement[384,400]
                    test: Identifier[388,389] name="n"
                    consequent: ReturnStatement[391,400]
                      argument: Literal[398,399] value=1 raw="1"
                  body[1]: IfStatement[404,446]
                    test: LogicalExpression[408,435] operator="||"
                      left: UnaryExpression[408,410] prefix operator="!"
                        argument: Identifier[409,410] name="o"
                      right: MemberExpression[414,435]
                        object: CallExpression[414,428]
                          callee: MemberExpression[414,425]
                            object: Identifier[414,420] name="Object"
                            property: Identifier[421,425] name="keys"
                          arguments: Identifier[426,427] name="o"
                        property: Identifier[429,435] name="length"
                    consequent: ReturnStatement[437,446]
                      argument: Literal[444,445] value=2 raw="2"
                  body[2]: ReturnStatement[450,459]
                    argument: Literal[457,458] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
export function a(count) {
  const o = {};
  const f = (n) => {
    if (n === "gray") return false;
    if (!o || Object.keys(o).length === 0) return true;
    return n in o;
  };
  return [
    f("x"),
    f("gray"),
    count((n) => {
      if (n) return 1;
      if (!o || Object.keys(o).length) return 2;
      return 3;
    })
  ];
}
```

## prints {"mode":"minify"}: code

```
export function a(count){const o={};const f=n=>{if(n==="gray")return false;if(!o||Object.keys(o).length===0)return true;return n in o};return[f("x"),f("gray"),count(n=>{if(n)return 1;if(!o||Object.keys(o).length)return 2;return 3})]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":{"fixture":"keepNoComment"}}}: code

```
export function a(count){let o={},f=n=>n==="gray"?!1:!o||Object.keys(o).length===0?!0:n in o;return[f("x"),f("gray"),count(n=>n?1:!o||Object.keys(o).length?2:3)]}
```

## prints {"mode":"copy"}: code

```
// A comments callback leaves each `if` to print as the `?:` its `return` takes,
// so the second test, folded to `o,...`, prints as the first one's alternate.
export function a(count) {
	const o = {};
	const f = (n) => {
		if (n === "gray") return false;
		if (!o || Object.keys(o).length === 0) return true;
		return n in o;
	};
	return [
		f("x"),
		f("gray"),
		count((n) => {
			if (n) return 1;
			if (!o || Object.keys(o).length) return 2;
			return 3;
		})
	];
}

```
