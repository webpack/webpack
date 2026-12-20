## tokenizes: tokens

```
export[7,13] var[14,17] name[18,19] =[20,21] string[22,28|23,27]="asdf" ,[28,29] name[30,31] =[32,33] name[34,35] ;[35,36] export[43,49] const[50,55] name[56,59] =[60,61] {[62,63] name[64,65] :[65,66] num[67,68] ,[68,69] name[70,71] :[71,72] num[73,74] }[75,76] ,[76,77] name[78,81] =[82,83] [[84,85] num[85,86] ,[86,87] num[88,89] ][89,90] ,[90,91] name[92,96] =[97,98] name[99,101] ([101,102] name[102,103] ,[103,104] name[105,106] )[106,107] ;[107,108] export[115,121] name[122,125] name[126,129] =[130,131] string[132,137|133,136]="a,b" ,[137,138] name[139,141] =[142,143] regexp[144,148|145,146|147,148]=/,/g ,[148,149] name[150,153] =[154,155] `[156,157] template[157,158] ${[158,160] name[160,161] }[161,162] template[162,163] ${[163,165] name[165,166] }[166,167] template[167,167] `[167,168] ,[168,169] name[170,174] =[175,176] num[177,178] ;[178,179] end=184
```

## parses: tree

```
Program[0,184] sourceType="module"
  body[0]: ExportNamedDeclaration[7,36]
    declaration: VariableDeclaration[14,36] kind="var"
      declarations[0]: VariableDeclarator[18,28]
        id: Identifier[18,19] name="a"
        init: Literal[22,28] value="asdf" raw="'asdf'"
      declarations[1]: VariableDeclarator[30,35]
        id: Identifier[30,31] name="q"
        init: Identifier[34,35] name="z"
  body[1]: ExportNamedDeclaration[43,108]
    declaration: VariableDeclaration[50,108] kind="const"
      declarations[0]: VariableDeclarator[56,76]
        id: Identifier[56,59] name="obj"
        init: ObjectExpression[62,76]
          properties[0]: Property[64,68] kind="init"
            key: Identifier[64,65] name="x"
            value: Literal[67,68] value=1 raw="1"
          properties[1]: Property[70,74] kind="init"
            key: Identifier[70,71] name="y"
            value: Literal[73,74] value=2 raw="2"
      declarations[1]: VariableDeclarator[78,90]
        id: Identifier[78,81] name="arr"
        init: ArrayExpression[84,90]
          elements[0]: Literal[85,86] value=1 raw="1"
          elements[1]: Literal[88,89] value=2 raw="2"
      declarations[2]: VariableDeclarator[92,107]
        id: Identifier[92,96] name="call"
        init: CallExpression[99,107]
          callee: Identifier[99,101] name="fn"
          arguments[0]: Identifier[102,103] name="a"
          arguments[1]: Identifier[105,106] name="b"
  body[2]: ExportNamedDeclaration[115,179]
    declaration: VariableDeclaration[122,179] kind="let"
      declarations[0]: VariableDeclarator[126,137]
        id: Identifier[126,129] name="str"
        init: Literal[132,137] value="a,b" raw="\"a,b\""
      declarations[1]: VariableDeclarator[139,148]
        id: Identifier[139,141] name="re"
        init: Literal[144,148] raw="/,/g"
      declarations[2]: VariableDeclarator[150,168]
        id: Identifier[150,153] name="tpl"
        init: TemplateLiteral[156,168]
          quasis[0]: TemplateElement[157,158] value={"raw":"a","cooked":"a"}
          quasis[1]: TemplateElement[162,163] value={"raw":",","cooked":","}
          quasis[2]: TemplateElement[167,167] value={"raw":"","cooked":""} tail
          expressions[0]: Identifier[160,161] name="x"
          expressions[1]: Identifier[165,166] name="y"
      declarations[3]: VariableDeclarator[170,178]
        id: Identifier[170,174] name="last"
        init: Literal[177,178] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export var a = "asdf", q = z;
export const obj = { x: 1, y: 2 }, arr = [1, 2], call = fn(a, b);
export let str = "a,b", re = /,/g, tpl = `a${x},${y}`, last = 1;
```

## prints {"mode":"minify"}: code

```
export var a="asdf",q=z;export const obj={x:1,y:2},arr=[1,2],call=fn(a,b);export let str="a,b",re=/,/g,tpl=`a${x},${y}`,last=1;
```

## prints {"mode":"copy"}: code

```

      export var a = 'asdf', q = z;
      export const obj = { x: 1, y: 2 }, arr = [1, 2], call = fn(a, b);
      export let str = "a,b", re = /,/g, tpl = `a${x},${y}`, last = 1;
    
```
