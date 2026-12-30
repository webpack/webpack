## tokenizes: tokens

```
comment[0,79|2,79|0,2]// function[80,88] name[89,92] ([92,93] name[93,97] )[97,98] {[99,100] switch[102,108] ([109,110] name[110,114] )[114,115] {[116,117] case[120,124] num[125,126] :[126,127] name[131,134] name[135,140] =[141,142] name[143,147] +/-[148,149] num[150,151] ;[151,152] name[156,159] name[160,163] =[164,165] name[166,170] +/-[171,172] num[173,174] ;[174,175] name[179,186] .[186,187] name[187,190] ([190,191] name[191,196] ,[196,197] name[198,201] )[201,202] ;[202,203] break[207,212] ;[212,213] case[216,220] num[221,222] :[222,223] name[227,234] .[234,235] name[235,238] ([238,239] string[239,244|240,243]="two" )[244,245] ;[245,246] name[250,257] .[257,258] name[258,261] ([261,262] string[262,273|263,272]="still two" )[273,274] ;[274,275] break[279,284] ;[284,285] case[288,292] num[293,294] :[294,295] var[299,302] name[303,304] =[305,306] name[307,313] ([313,314] name[314,318] )[318,319] ;[319,320] var[324,327] name[328,329] =[330,331] name[332,333] +/-[334,335] string[336,339|337,338]="!" ;[339,340] name[344,351] .[351,352] name[352,355] ([355,356] name[356,357] ,[357,358] name[359,360] )[360,361] ;[361,362] default[365,372] :[372,373] const[377,382] name[383,386] =[387,388] name[389,393] +/-[394,395] num[396,397] ;[397,398] const[402,407] name[408,412] =[413,414] name[415,418] *[419,420] num[421,422] ;[422,423] name[427,434] .[434,435] name[435,438] ([438,439] name[439,442] ,[442,443] name[444,448] )[448,449] ;[449,450] name[454,461] .[461,462] name[462,465] ([465,466] string[466,475|467,474]="default" )[475,476] ;[476,477] }[479,480] }[481,482] name[483,486] ([486,487] num[487,488] )[488,489] ;[489,490] name[491,494] ([494,495] num[495,496] )[496,497] ;[497,498] name[499,502] ([502,503] num[503,504] )[504,505] ;[505,506] name[507,510] ([510,511] num[511,512] )[512,513] ;[513,514] end=515
```

## parses: tree

```
Program[0,515] sourceType="module"
  body[0]: FunctionDeclaration[80,482]
    id: Identifier[89,92] name="run"
    params: Identifier[93,97] name="code"
    body: BlockStatement[99,482]
      body: SwitchStatement[102,480]
        discriminant: Identifier[110,114] name="code"
        cases[0]: SwitchCase[120,213]
          test: Literal[125,126] value=1 raw="1"
          consequent[0]: VariableDeclaration[131,152] kind="let"
            declarations: VariableDeclarator[135,151]
              id: Identifier[135,140] name="apple"
              init: BinaryExpression[143,151] operator="+"
                left: Identifier[143,147] name="code"
                right: Literal[150,151] value=1 raw="1"
          consequent[1]: VariableDeclaration[156,175] kind="let"
            declarations: VariableDeclarator[160,174]
              id: Identifier[160,163] name="dog"
              init: BinaryExpression[166,174] operator="+"
                left: Identifier[166,170] name="code"
                right: Literal[173,174] value=4 raw="4"
          consequent[2]: ExpressionStatement[179,203]
            expression: CallExpression[179,202]
              callee: MemberExpression[179,190]
                object: Identifier[179,186] name="console"
                property: Identifier[187,190] name="log"
              arguments[0]: Identifier[191,196] name="apple"
              arguments[1]: Identifier[198,201] name="dog"
          consequent[3]: BreakStatement[207,213]
        cases[1]: SwitchCase[216,285]
          test: Literal[221,222] value=2 raw="2"
          consequent[0]: ExpressionStatement[227,246]
            expression: CallExpression[227,245]
              callee: MemberExpression[227,238]
                object: Identifier[227,234] name="console"
                property: Identifier[235,238] name="log"
              arguments: Literal[239,244] value="two" raw="\"two\""
          consequent[1]: ExpressionStatement[250,275]
            expression: CallExpression[250,274]
              callee: MemberExpression[250,261]
                object: Identifier[250,257] name="console"
                property: Identifier[258,261] name="log"
              arguments: Literal[262,273] value="still two" raw="\"still two\""
          consequent[2]: BreakStatement[279,285]
        cases[2]: SwitchCase[288,362]
          test: Literal[293,294] value=3 raw="3"
          consequent[0]: VariableDeclaration[299,320] kind="var"
            declarations: VariableDeclarator[303,319]
              id: Identifier[303,304] name="x"
              init: CallExpression[307,319]
                callee: Identifier[307,313] name="String"
                arguments: Identifier[314,318] name="code"
          consequent[1]: VariableDeclaration[324,340] kind="var"
            declarations: VariableDeclarator[328,339]
              id: Identifier[328,329] name="y"
              init: BinaryExpression[332,339] operator="+"
                left: Identifier[332,333] name="x"
                right: Literal[336,339] value="!" raw="\"!\""
          consequent[2]: ExpressionStatement[344,362]
            expression: CallExpression[344,361]
              callee: MemberExpression[344,355]
                object: Identifier[344,351] name="console"
                property: Identifier[352,355] name="log"
              arguments[0]: Identifier[356,357] name="x"
              arguments[1]: Identifier[359,360] name="y"
        cases[3]: SwitchCase[365,477]
          consequent[0]: VariableDeclaration[377,398] kind="const"
            declarations: VariableDeclarator[383,397]
              id: Identifier[383,386] name="cat"
              init: BinaryExpression[389,397] operator="+"
                left: Identifier[389,393] name="code"
                right: Literal[396,397] value=3 raw="3"
          consequent[1]: VariableDeclaration[402,423] kind="const"
            declarations: VariableDeclarator[408,422]
              id: Identifier[408,412] name="bird"
              init: BinaryExpression[415,422] operator="*"
                left: Identifier[415,418] name="cat"
                right: Literal[421,422] value=2 raw="2"
          consequent[2]: ExpressionStatement[427,450]
            expression: CallExpression[427,449]
              callee: MemberExpression[427,438]
                object: Identifier[427,434] name="console"
                property: Identifier[435,438] name="log"
              arguments[0]: Identifier[439,442] name="cat"
              arguments[1]: Identifier[444,448] name="bird"
          consequent[3]: ExpressionStatement[454,477]
            expression: CallExpression[454,476]
              callee: MemberExpression[454,465]
                object: Identifier[454,461] name="console"
                property: Identifier[462,465] name="log"
              arguments: Literal[466,475] value="default" raw="\"default\""
  body[1]: ExpressionStatement[483,490]
    expression: CallExpression[483,489]
      callee: Identifier[483,486] name="run"
      arguments: Literal[487,488] value=1 raw="1"
  body[2]: ExpressionStatement[491,498]
    expression: CallExpression[491,497]
      callee: Identifier[491,494] name="run"
      arguments: Literal[495,496] value=2 raw="2"
  body[3]: ExpressionStatement[499,506]
    expression: CallExpression[499,505]
      callee: Identifier[499,502] name="run"
      arguments: Literal[503,504] value=3 raw="3"
  body[4]: ExpressionStatement[507,514]
    expression: CallExpression[507,513]
      callee: Identifier[507,510] name="run"
      arguments: Literal[511,512] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function run(code) {
  switch (code) {
    case 1:
      let apple = code + 1;
      let dog = code + 4;
      console.log(apple, dog);
      break;
    case 2:
      console.log("two");
      console.log("still two");
      break;
    case 3:
      var x = String(code);
      var y = x + "!";
      console.log(x, y);
    default:
      const cat = code + 3;
      const bird = cat * 2;
      console.log(cat, bird);
      console.log("default");
  }
}
run(1);
run(2);
run(3);
run(4);
```

## prints {"mode":"minify"}: code

```
function run(code){switch(code){case 1:let apple=code+1;let dog=code+4;console.log(apple,dog);break;case 2:console.log("two");console.log("still two");break;case 3:var x=String(code);var y=x+"!";console.log(x,y);default:const cat=code+3;const bird=cat*2;console.log(cat,bird);console.log("default")}}run(1);run(2);run(3);run(4);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function run(code){switch(code){case 1:let apple=code+1,dog=code+4;console.log(apple,dog);break;case 2:console.log("two"),console.log("still two");break;case 3:var x=String(code);console.log(x,x+"!");default:let cat=code+3,bird=cat*2;console.log(cat,bird),console.log("default")}}run(1),run(2),run(3),run(4);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function run(code){switch(code){case 1:let apple=code+1,dog=code+4;console.log(apple,dog);break;case 2:console.log("two"),console.log("still two");break;case 3:var x=String(code);console.log(x,x+"!");default:let cat=code+3,bird=cat*2;console.log(cat,bird),console.log("default")}}run(1),run(2),run(3),run(4);
```

## prints {"mode":"copy"}: code

```
// The declarations and expressions a `switch` case lists join as a block's do.
function run(code) {
	switch (code) {
		case 1:
			let apple = code + 1;
			let dog = code + 4;
			console.log(apple, dog);
			break;
		case 2:
			console.log("two");
			console.log("still two");
			break;
		case 3:
			var x = String(code);
			var y = x + "!";
			console.log(x, y);
		default:
			const cat = code + 3;
			const bird = cat * 2;
			console.log(cat, bird);
			console.log("default");
	}
}
run(1);
run(2);
run(3);
run(4);

```
