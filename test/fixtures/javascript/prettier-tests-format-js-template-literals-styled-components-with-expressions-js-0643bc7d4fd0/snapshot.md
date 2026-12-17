## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] name[15,21] .[21,22] name[22,23] `[23,24] template[24,49] ${[49,51] name[51,56] =>[56,58] name[58,63] .[63,64] name[64,71] }[71,72] template[72,74] `[74,75] ;[75,76] name[78,84] .[84,85] name[85,88] `[88,89] template[89,100] ${[100,102] name[102,107] =>[107,109] name[109,114] .[114,115] name[115,122] }[122,123] template[123,134] ${[134,136] name[136,141] =>[141,143] name[143,148] .[148,149] name[149,155] }[155,156] template[156,174] ${[174,176] name[176,181] =>[181,183] name[183,188] .[188,189] name[189,195] }[195,196] template[196,201] `[201,202] ;[202,203] const[205,210] name[211,223] =[224,225] name[226,232] .[232,233] name[233,236] `[236,237] template[237,345] ${[345,347] name[347,352] =>[353,355] name[356,361] .[361,362] name[362,370] ?[371,372] string[373,385|374,384]="margin-top" :[386,387] string[388,401|389,400]="margin-left" }[401,402] template[402,417] `[417,418] ;[418,419] const[421,426] name[427,433] =[434,435] name[436,439] `[439,440] template[440,702] `[702,703] ;[703,704] end=705
```

## parses: tree

```
Program[0,705] sourceType="module"
  body[0]: VariableDeclaration[0,76] kind="const"
    declarations: VariableDeclarator[6,75]
      id: Identifier[6,12] name="Button"
      init: TaggedTemplateExpression[15,75]
        tag: MemberExpression[15,23]
          object: Identifier[15,21] name="styled"
          property: Identifier[22,23] name="a"
        quasi: TemplateLiteral[23,75]
          quasis[0]: TemplateElement[24,49] value={"raw":"\n/* Comment */\n\tdisplay: ","cooked":"\n/* Comment */\n\tdisplay: "}
          quasis[1]: TemplateElement[72,74] value={"raw":";\n","cooked":";\n"} tail
          expressions: ArrowFunctionExpression[51,71] expression
            params: Identifier[51,56] name="props"
            body: MemberExpression[58,71]
              object: Identifier[58,63] name="props"
              property: Identifier[64,71] name="display"
  body[1]: ExpressionStatement[78,203]
    expression: TaggedTemplateExpression[78,202]
      tag: MemberExpression[78,88]
        object: Identifier[78,84] name="styled"
        property: Identifier[85,88] name="div"
      quasi: TemplateLiteral[88,202]
        quasis[0]: TemplateElement[89,100] value={"raw":"\n\tdisplay: ","cooked":"\n\tdisplay: "}
        quasis[1]: TemplateElement[123,134] value={"raw":";\n\tborder: ","cooked":";\n\tborder: "}
        quasis[2]: TemplateElement[156,174] value={"raw":"px;\n\tmargin: 10px ","cooked":"px;\n\tmargin: 10px "}
        quasis[3]: TemplateElement[196,201] value={"raw":"px ;\n","cooked":"px ;\n"} tail
        expressions[0]: ArrowFunctionExpression[102,122] expression
          params: Identifier[102,107] name="props"
          body: MemberExpression[109,122]
            object: Identifier[109,114] name="props"
            property: Identifier[115,122] name="display"
        expressions[1]: ArrowFunctionExpression[136,155] expression
          params: Identifier[136,141] name="props"
          body: MemberExpression[143,155]
            object: Identifier[143,148] name="props"
            property: Identifier[149,155] name="border"
        expressions[2]: ArrowFunctionExpression[176,195] expression
          params: Identifier[176,181] name="props"
          body: MemberExpression[183,195]
            object: Identifier[183,188] name="props"
            property: Identifier[189,195] name="border"
  body[2]: VariableDeclaration[205,419] kind="const"
    declarations: VariableDeclarator[211,418]
      id: Identifier[211,223] name="EqualDivider"
      init: TaggedTemplateExpression[226,418]
        tag: MemberExpression[226,236]
          object: Identifier[226,232] name="styled"
          property: Identifier[233,236] name="div"
        quasi: TemplateLiteral[236,418]
          quasis[0]: TemplateElement[237,345] value={"raw":"\nmargin: 0.5rem;\n\t\tpadding: 1rem;\n\tbackground: papayawhip    ;\n\n\t> * {\n\tflex: 1;\n\n\t&:not(:first-child) {\n\t\t\t","cooked":"\nmargin: 0.5rem;\n\t\tpadding: 1rem;\n\tbackground: papayawhip    ;\n\n\t> * {\n\tflex: 1;\n\n\t&:not(:first-child) {\n\t\t\t"}
          quasis[1]: TemplateElement[402,417] value={"raw":": 1rem;\n\t\t}\n\t}\n","cooked":": 1rem;\n\t\t}\n\t}\n"} tail
          expressions: ArrowFunctionExpression[347,401] expression
            params: Identifier[347,352] name="props"
            body: ConditionalExpression[356,401]
              test: MemberExpression[356,370]
                object: Identifier[356,361] name="props"
                property: Identifier[362,370] name="vertical"
              consequent: Literal[373,385] value="margin-top" raw="'margin-top'"
              alternate: Literal[388,401] value="margin-left" raw="'margin-left'"
  body[3]: VariableDeclaration[421,704] kind="const"
    declarations: VariableDeclarator[427,703]
      id: Identifier[427,433] name="header"
      init: TaggedTemplateExpression[436,703]
        tag: Identifier[436,439] name="css"
        quasi: TemplateLiteral[439,703]
          quasis: TemplateElement[440,702] value={"raw":"\n.top-bar {background:black;\nmargin: 0;\n    position: fixed;\n\ttop: 0;left:0;\n\twidth: 100%;\n    text-align: center     ;\n\tpadding: 15px  0  0  1em;\n\t\tz-index: 9999;\n}\n\n.top-bar .logo {\n  height: 30px;\n  margin: auto; \n    position: absolute;\n\tleft: 0;right: 0;\n}\n","cooked":"\n.top-bar {background:black;\nmargin: 0;\n    position: fixed;\n\ttop: 0;left:0;\n\twidth: 100%;\n    text-align: center     ;\n\tpadding: 15px  0  0  1em;\n\t\tz-index: 9999;\n}\n\n.top-bar .logo {\n  height: 30px;\n  margin: auto; \n    position: absolute;\n\tleft: 0;right: 0;\n}\n"} tail
```

## prints {"mode":"beautify"}: code

```
const Button = styled.a`
/* Comment */
	display: ${(props) => props.display};
`;

styled.div`
	display: ${(props) => props.display};
	border: ${(props) => props.border}px;
	margin: 10px ${(props) => props.border}px ;
`;

const EqualDivider = styled.div`
margin: 0.5rem;
		padding: 1rem;
	background: papayawhip    ;

	> * {
	flex: 1;

	&:not(:first-child) {
			${(props) => props.vertical ? "margin-top" : "margin-left"}: 1rem;
		}
	}
`;

const header = css`
.top-bar {background:black;
margin: 0;
    position: fixed;
	top: 0;left:0;
	width: 100%;
    text-align: center     ;
	padding: 15px  0  0  1em;
		z-index: 9999;
}

.top-bar .logo {
  height: 30px;
  margin: auto; 
    position: absolute;
	left: 0;right: 0;
}
`;
```

## prints {"mode":"minify"}: code

```
const Button=styled.a`
/* Comment */
	display: ${props=>props.display};
`;styled.div`
	display: ${props=>props.display};
	border: ${props=>props.border}px;
	margin: 10px ${props=>props.border}px ;
`;const EqualDivider=styled.div`
margin: 0.5rem;
		padding: 1rem;
	background: papayawhip    ;

	> * {
	flex: 1;

	&:not(:first-child) {
			${props=>props.vertical?"margin-top":"margin-left"}: 1rem;
		}
	}
`;const header=css`
.top-bar {background:black;
margin: 0;
    position: fixed;
	top: 0;left:0;
	width: 100%;
    text-align: center     ;
	padding: 15px  0  0  1em;
		z-index: 9999;
}

.top-bar .logo {
  height: 30px;
  margin: auto; 
    position: absolute;
	left: 0;right: 0;
}
`;
```

## prints {"mode":"copy"}: code

```
const Button = styled.a`
/* Comment */
	display: ${props=>props.display};
`;

styled.div`
	display: ${props=>props.display};
	border: ${props=>props.border}px;
	margin: 10px ${props=>props.border}px ;
`;

const EqualDivider = styled.div`
margin: 0.5rem;
		padding: 1rem;
	background: papayawhip    ;

	> * {
	flex: 1;

	&:not(:first-child) {
			${props => props.vertical ? 'margin-top' : 'margin-left'}: 1rem;
		}
	}
`;

const header = css`
.top-bar {background:black;
margin: 0;
    position: fixed;
	top: 0;left:0;
	width: 100%;
    text-align: center     ;
	padding: 15px  0  0  1em;
		z-index: 9999;
}

.top-bar .logo {
  height: 30px;
  margin: auto; 
    position: absolute;
	left: 0;right: 0;
}
`;

```
