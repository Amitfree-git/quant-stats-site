# L24 Rank IC：排序信息与稳健性

<section class="cor-daily" aria-labelledby="rank-ic-order">
<h2 id="rank-ic-order">Rank IC：分数能不能把股票排对顺序？</h2>
<p class="cor-date">2026-12-30 · 约 7 分钟</p>
<p>上节 L23 用 Pearson IC 检查当日因子分数与随后同一持有期收益的线性相关性。今天只改变一步：先排名，再算相关性。所有股票和收益均为虚构教学示例，不承诺收益。</p>
<h3 id="rank-ic-order-example">1. 先从五只股票看起</h3>
<p>固定同一天的股票池与打分时间，分数越高表示事前越看好。等统一持有期结束，按同一只股票逐行配对：</p>
<div class="table-wrap"><table><thead><tr><th>股票</th><th>因子分数</th><th>随后一周收益</th><th>因子名次</th><th>收益名次</th></tr></thead><tbody><tr><td>A</td><td>1</td><td>1%</td><td>1</td><td>1</td></tr><tr><td>B</td><td>2</td><td>2%</td><td>2</td><td>2</td></tr><tr><td>C</td><td>3</td><td>3%</td><td>3</td><td>3</td></tr><tr><td>D</td><td>4</td><td>4%</td><td>4</td><td>4</td></tr><tr><td>E</td><td>5</td><td>40%</td><td>5</td><td>5</td></tr></tbody></table></div>
<p>五只股票的排序完全正确，但 E 的收益特别大，打破了原始分数与收益之间的直线比例。原始数值的 Pearson IC ≈ 0.753；如果只把 E 的收益改成 5%，Pearson IC 就等于 1。两种情景的次序却完全一样。</p>
<figure class="cor-figure"><a href="../../assets/images/rank-ic-order-20261230.png" target="_blank" rel="noopener"><img src="../../assets/images/rank-ic-order-20261230.png" width="1440" height="1000" loading="lazy" alt="五只虚构股票的分数为1、2、3、4、5，未来收益为1%、2%、3%、4%、40%。左图显示原始值相关约0.753；右图因子和收益名次从小到大均为1、2、3、4、5，Rank IC等于1。" /></a><figcaption>左图保留原始数值的幅度，右图比较排名；点击可查看原图。图中 1 表示最小，5 表示最大。</figcaption></figure>
<h3 id="rank-ic-order-calculation">2. 先排名，再相关</h3>
<p>将两列分别从小到大排名，保留股票配对。因子名次为 1、2、3、4、5，收益名次也为 1、2、3、4、5。再用 Pearson 相关系数衡量名次的关系，即 Spearman 秩相关：</p>
<p>$$RankIC_t=Corr_i(Rank(F_{i,t}),Rank(R_{i,t\\to t+h}))$$</p>
<p>两列完全一样且不是常数，所以 Rank IC = 1。不论 E 涨 5% 还是 40%，它都是最高名次，Rank IC 不变。</p>
<h3 id="rank-ic-order-use">3. 如何在量化研究中使用</h3>
<p>从 500 只股票中按因子分数选 20 只时，Rank IC 可以衡量全截面排序能力。正值表示高分股票随后倾向于有较高收益；负值表示相反；接近零表示没有明显的单调排序关系。Pearson IC 与 Rank IC 最好同时观察。秩相关对保持排序的严格递增变换不变，对严格递减变换会改变符号；并列值使用平均秩。若一列完全相同，相关系数无定义，不能填 0。</p>
<p>Rank IC 会丢失幅度信息，不能说明收益、胜率、成本后的表现，也不能仅凭某一天五只股票判断长期因子有效。研究时应先确定股票池、可获得的因子时间、交易起点及持有期，再按多个日期验证，避免未来数据泄漏。</p>
<h3 id="rank-ic-order-practice">4. 小练习</h3>
<p>保持五只股票的分数不变，把收益改为 1%、3%、2%、4%、40%。B 和 C 的真实收益名次互换了。Rank IC 还是 1 吗？会是 0.9、0.5，还是 0？先写出两列名次，再看答案。</p>
<details class="cor-answer" id="rank-ic-order-answer">
<summary>展开答案与计算</summary>
<p>因子名次为 1、2、3、4、5；收益名次为 1、3、2、4、5。两列均值为 3，偏差乘积和为 4+0+0+1+4=9；各自偏差平方和为 10，所以 Rank IC=9/10=0.9。它不是 90% 的收益率或胜率。</p>
<p>没有并列名次时，也可用 $1-6\\sum_i d_i^2/[n(n^2-1)]$，其中 $d_i$ 是同一只股票两种名次之差，$n=5$。本例差的平方和为 2，结果为 0.9；有并列时直接用平均秩的 Pearson 相关。</p>
</details>
<p><strong>本课记忆点：</strong>Pearson IC 看数值的线性关系，Rank IC 看名次的单调关系。下一课再看多个日期的 IC 是否稳定。</p>
</section>
