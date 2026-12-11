# Documentation links

[inline](https://example.test/ok) and ![image](./image.svg).

[reference][target] and [target].

[target]: https://example.test/missing "title"

<https://example.test/redirect> and <user@example.test>.

Visit www.example.test/literal.

<a href="./guide.md"><img src="https://example.test/image?a=1&amp;b=2"></a>

| Link |
| --- |
| [table](https://example.test/table) |
| `[code](https://example.test/ignored-cell)` and \[escaped](./ignored-escape.md) |

`[code](https://example.test/ignored-inline)`

```md
[fenced](https://example.test/ignored-fence)
```

<!-- <a href="https://example.test/ignored-comment">hidden</a> -->

![alt [ignored](./ignored-alt.md)](./image.svg)

![alt [ignored](./ignored-alt-reference.md)][image]

[image]: ./image.svg
