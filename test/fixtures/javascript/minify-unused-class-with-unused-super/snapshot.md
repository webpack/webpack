## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] class[16,21] name[22,26] {[27,28] }[28,29] class[31,36] name[37,43] extends[44,51] ([52,53] comment[53,90|55,88|53,55]/* null[91,95] &&[96,98] ([99,100] name[100,104] )[104,105] ||[106,108] class[109,114] {[115,116] }[116,117] )[117,118] {[119,120] name[123,134] ([134,135] )[135,136] {[137,138] super[142,147] ([147,148] )[148,149] ;[149,150] this[154,158] .[158,159] name[159,167] =[168,169] true[170,174] ;[174,175] }[178,179] }[181,182] class[184,189] name[190,197] extends[198,205] ([206,207] null[207,211] ??[212,214] class[215,220] {[221,222] }[222,223] )[223,224] {[225,226] }[226,227] class[229,234] name[235,239] extends[240,247] ([248,249] comment[249,286|251,284|249,251]/* null[287,291] &&[292,294] ([295,296] name[296,300] )[300,301] ||[302,304] class[305,310] {[311,312] }[312,313] )[313,314] {[315,316] name[319,320] ([320,321] )[321,322] {[323,324] return[328,334] num[335,336] ;[336,337] }[340,341] }[343,344] name[346,353] .[353,354] name[354,357] ([357,358] new[358,361] name[362,366] ([366,367] )[367,368] ,[368,369] new[370,373] name[374,378] ([378,379] )[379,380] .[380,381] name[381,382] ([382,383] )[383,384] )[384,385] ;[385,386] class[388,393] name[394,401] extends[402,409] ([410,411] null[411,415] ||[416,418] name[419,426] )[426,427] {[428,429] }[429,430] }[431,432] )[432,433] ([433,434] )[434,435] ;[435,436] end=437
```

## parses: tree

```
Program[0,437] sourceType="module"
  body: ExpressionStatement[0,436]
    expression: CallExpression[0,435]
      callee: FunctionExpression[1,432]
        body: BlockStatement[13,432]
          body[0]: ClassDeclaration[16,29]
            id: Identifier[22,26] name="Base"
            body: ClassBody[27,29]
          body[1]: ClassDeclaration[31,182]
            id: Identifier[37,43] name="Unused"
            superClass: LogicalExpression[91,117] operator="||"
              left: LogicalExpression[91,105] operator="&&"
                left: Literal[91,95] raw="null"
                right: Identifier[100,104] name="Base"
              right: ClassExpression[109,117]
                body: ClassBody[115,117]
            body: ClassBody[119,182]
              body: MethodDefinition[123,179] kind="constructor"
                key: Identifier[123,134] name="constructor"
                value: FunctionExpression[134,179]
                  body: BlockStatement[137,179]
                    body[0]: ExpressionStatement[142,150]
                      expression: CallExpression[142,149]
                        callee: Super[142,147]
                    body[1]: ExpressionStatement[154,175]
                      expression: AssignmentExpression[154,174] operator="="
                        left: MemberExpression[154,167]
                          object: ThisExpression[154,158]
                          property: Identifier[159,167] name="isUnused"
                        right: Literal[170,174] value=true raw="true"
          body[2]: ClassDeclaration[184,227]
            id: Identifier[190,197] name="Nullish"
            superClass: LogicalExpression[207,223] operator="??"
              left: Literal[207,211] raw="null"
              right: ClassExpression[215,223]
                body: ClassBody[221,223]
            body: ClassBody[225,227]
          body[3]: ClassDeclaration[229,344]
            id: Identifier[235,239] name="Used"
            superClass: LogicalExpression[287,313] operator="||"
              left: LogicalExpression[287,301] operator="&&"
                left: Literal[287,291] raw="null"
                right: Identifier[296,300] name="Base"
              right: ClassExpression[305,313]
                body: ClassBody[311,313]
            body: ClassBody[315,344]
              body: MethodDefinition[319,341] kind="method"
                key: Identifier[319,320] name="m"
                value: FunctionExpression[320,341]
                  body: BlockStatement[323,341]
                    body: ReturnStatement[328,337]
                      argument: Literal[335,336] value=1 raw="1"
          body[4]: ExpressionStatement[346,386]
            expression: CallExpression[346,385]
              callee: MemberExpression[346,357]
                object: Identifier[346,353] name="console"
                property: Identifier[354,357] name="log"
              arguments[0]: NewExpression[358,368]
                callee: Identifier[362,366] name="Base"
              arguments[1]: CallExpression[370,384]
                callee: MemberExpression[370,382]
                  object: NewExpression[370,380]
                    callee: Identifier[374,378] name="Used"
                  property: Identifier[381,382] name="m"
          body[5]: ClassDeclaration[388,430]
            id: Identifier[394,401] name="Unknown"
            superClass: LogicalExpression[411,426] operator="||"
              left: Literal[411,415] raw="null"
              right: Identifier[419,426] name="Missing"
            body: ClassBody[428,430]
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    class Base {}
    class Unused extends(null && Base || class {}){
      constructor() {
        super();
        this.isUnused = true;
      }
    }
    class Nullish extends(null ?? class {}){}
    class Used extends(null && Base || class {}){
      m() {
        return 1;
      }
    }
    console.log(new Base(), (new Used()).m());
    class Unknown extends(null || Missing){}
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){class Base{}class Unused extends(null&&Base||class{}){constructor(){super();this.isUnused=true}}class Nullish extends(null??class{}){}class Used extends(null&&Base||class{}){m(){return 1}}console.log(new Base,(new Used).m());class Unknown extends(null||Missing){}})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
{class Base{}class Used extends class{}{m(){return 1}}console.log(new Base,(new Used).m());class Unknown extends Missing{}}
```

## prints {"mode":"copy"}: code

```
(function () {
	class Base {}
	class Unused extends (/* unused pure expression or super */ null && (Base) || class {}) {
		constructor() {
			super();
			this.isUnused = true;
		}
	}
	class Nullish extends (null ?? class {}) {}
	class Used extends (/* unused pure expression or super */ null && (Base) || class {}) {
		m() {
			return 1;
		}
	}
	console.log(new Base(), new Used().m());
	class Unknown extends (null || Missing) {}
})();

```
